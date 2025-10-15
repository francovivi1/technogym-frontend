import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import customCss from "./RecetasDetail.module.css";

const RecetasDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [receta, setReceta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Guardar ultima vista
  useEffect(() => {
    const fromView =
      location.state?.fromView || localStorage.getItem("lastView") || "rutinas";
    localStorage.setItem("lastView", fromView);
  }, [location.state]);

  // Volver al dashboard
const handleVolver = () => {
  const fromView = location.state?.fromView || localStorage.getItem("lastView") || "nutricion";
  localStorage.setItem("lastView", fromView);
  navigate("/dashboard");
};

  // Traer receta
  useEffect(() => {
    const fetchReceta = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/recetas/${id}`);
        setReceta(res.data);
      } catch (err) {
        console.error("Error al obtener detalle de receta:", err);
        setError("No se pudo cargar la receta.");
      } finally {
        setLoading(false);
      }
    };

    fetchReceta();
  }, [id]);

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;
  if (!receta) return <p>No se encontró la receta</p>;

  // Manejar ingredientes: si viene como string o array
  let ingredientesArray = [];
  if (Array.isArray(receta.ingredientes)) {
    ingredientesArray = receta.ingredientes;
  } else if (typeof receta.ingredientes === "string") {
    ingredientesArray = receta.ingredientes.split(",").map((i) => i.trim());
  }

  return (
    <div className={customCss.detalle}>
      <button className={customCss.volver} onClick={handleVolver}>
        ← Volver
      </button>

      <div className={customCss.contenedor}>
        <div className={customCss.imagenContainer}>
          <img
            src={receta.imagen ? `http://localhost:3000${receta.imagen}` : "/placeholder.png"}
            alt={receta.titulo || "Receta"}
          />
        </div>

        <div className={customCss.info}>
          <h2 className={customCss.titulo}>{receta.titulo || "Sin título"}</h2>
          <p className={customCss.descripcion}>
            {receta.categoria || "Sin categoría"}{" "}
            {receta.area ? `— ${receta.area}` : ""}
          </p>

          <div className={customCss.bloques}>
            <div className={customCss.columna}>
              <h3>Ingredientes</h3>
              {ingredientesArray.length > 0 ? (
                <ul>
                  {ingredientesArray.map((ing, idx) => (
                    <li key={idx}>{ing}</li>
                  ))}
                </ul>
              ) : (
                <p>Sin ingredientes disponibles</p>
              )}
            </div>

            <div className={customCss.columna}>
              <h3>Información Nutricional</h3>
              <ul>
                <li>Calorías: {receta.calorias ?? "—"} kcal</li>
                <li>Carbohidratos: {receta.carbohidratos ?? "—"} g</li>
                <li>Proteínas: {receta.proteinas ?? "—"} g</li>
                <li>Grasas: {receta.grasas ?? "—"} g</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className={customCss.instrucciones}>
        <h3>Instrucciones</h3>
        <p>{receta.instrucciones || "No hay instrucciones disponibles."}</p>
      </div>
    </div>
  );
};

export default RecetasDetail;