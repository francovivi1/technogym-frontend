import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import customCss from "./RecetasDetail.module.css";

// Divide el texto largo en bloques seguros (400 palabras por bloque)
const dividirTextoEnBloques = (texto, maxPalabras = 400) => {
  const palabras = texto.split(" ");
  const bloques = [];
  for (let i = 0; i < palabras.length; i += maxPalabras) {
    bloques.push(palabras.slice(i, i + maxPalabras).join(" "));
  }
  return bloques;
};

// ✅ Traduce un bloque usando tu backend NestJS
const traducirBloque = async (bloque) => {
  try {
    const res = await fetch(
      `http://localhost:3000/traduccion?texto=${encodeURIComponent(bloque)}&to=es`
    );
    const data = await res.json();
    console.log("traduccion del back: ", data);
    
    return data.traduccion || data.translated || data.text || bloque; // tolerante a la forma de respuesta
  } catch (err) {
    console.error("Error al traducir bloque:", err);
    return bloque;
  }
};

const RecetasDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  // Traducciones
  const [tituloTraducido, setTituloTraducido] = useState("");
  const [areaTraducida, setAreaTraducida] = useState("");
  const [categoriaTraducida, setCategoriaTraducida] = useState("");
  const [ingredientTraducido, setIngredientTraducido] = useState([]);
  const [traduccion, setTraduccion] = useState("");

  useEffect(() => {
    const fromView =
      location.state?.fromView ||
      localStorage.getItem("lastView") ||
      "rutinas";
    localStorage.setItem("lastView", fromView);
  }, []);

  const handleVolver = () => {
    const fromView =
      location.state?.fromView ||
      localStorage.getItem("lastView") ||
      "rutinas";
    localStorage.setItem("lastView", fromView);
    navigate("/dashboard");
  };

  useEffect(() => {
    const fetchMeal = async () => {
      try {
        const res = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        const data = res.data.meals[0];
        setMeal(data);

        // ✅ Verificamos cache local
        const cache = leerDeCache(id);
        if (cache) {
          setTituloTraducido(cache.titulo);
          setAreaTraducida(cache.area);
          setCategoriaTraducida(cache.categoria);
          setIngredientTraducido(cache.ingredientes);
          setTraduccion(cache.instrucciones);
          setLoading(false);
          return;
        }

        // ✅ Traducciones en paralelo
        const [titulo, area, categoria] = await Promise.all([
          traducirBloque(data.strMeal),
          traducirBloque(data.strArea),
          traducirBloque(data.strCategory),
        ]);

        setTituloTraducido(titulo);
        setAreaTraducida(area);
        setCategoriaTraducida(categoria);

        // ✅ Ingredientes
        const ingredientes = Array.from(
          { length: 20 },
          (_, i) => data[`strIngredient${i + 1}`]
        ).filter((ing) => ing && ing.trim() !== "");

        const ingredientesTraducidos = await Promise.all(
          ingredientes.map((ing) => traducirBloque(ing))
        );
        setIngredientTraducido(ingredientesTraducidos);

        // ✅ Instrucciones
        const bloques = dividirTextoEnBloques(data.strInstructions, 50);
        const traducciones = await Promise.all(
          bloques.map((bloque) => traducirBloque(bloque))
        );
        const instruccionesTraducidas = traducciones.join(" ");
        setTraduccion(instruccionesTraducidas);

        // ✅ Guardar en cache
        guardarEnCache(id, {
          titulo,
          area,
          categoria,
          ingredientes: ingredientesTraducidos,
          instrucciones: instruccionesTraducidas,
        });
      } catch (err) {
        console.error("Error al obtener detalle:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMeal();
  }, [id]);

  // Helpers de cache local
  const guardarEnCache = (id, traducciones) => {
    localStorage.setItem(`receta_${id}`, JSON.stringify(traducciones));
  };

  const leerDeCache = (id) => {
    const data = localStorage.getItem(`receta_${id}`);
    return data ? JSON.parse(data) : null;
  };

  if (loading) return <p>Cargando...</p>;
  if (!meal) return <p>No se encontró la receta</p>;

  return (
    <div className={customCss.detalle}>
      <button className={customCss.volver} onClick={handleVolver}>
        ← Volver
      </button>

      <div className={customCss.contenedor}>
        <div className={customCss.imagenContainer}>
          <img src={meal.strMealThumb} alt={meal.strMeal} />
        </div>

        <div className={customCss.info}>
          <h2 className={customCss.titulo}>
            {tituloTraducido || meal.strMeal}
          </h2>
          <p className={customCss.descripcion}>
            {categoriaTraducida} — {areaTraducida}
          </p>

          <div className={customCss.bloques}>
            <div className={customCss.columna}>
              <h3>Ingredientes</h3>
              <ul>
                {(ingredientTraducido.length > 0
                  ? ingredientTraducido
                  : Array.from({ length: 20 }, (_, i) =>
                      meal[`strIngredient${i + 1}`]
                    ).filter((ing) => ing && ing.trim() !== "")
                ).map((ing, idx) => (
                  <li key={idx}>{ing}</li>
                ))}
              </ul>
            </div>

            <div className={customCss.columna}>
              <h3>Información Nutricional</h3>
              <ul>
                <li>Calorías: — kcal</li>
                <li>Carbohidratos: — g</li>
                <li>Proteínas: — g</li>
                <li>Grasas: — g</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className={customCss.instrucciones}>
        <h3>Instrucciones</h3>
        <p>{traduccion || meal.strInstructions}</p>
      </div>
    </div>
  );
};

export default RecetasDetail;