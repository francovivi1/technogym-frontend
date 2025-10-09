import React, { useEffect, useState } from "react";
import axios from "axios";
import customCss from "./RecetasPage.module.css";

const categorias = [
  "Todas",
  "Desayuno",
  "Colacion",
  "Almuerzo",
  "Merienda",
  "Cena",
];

const RecetasPage = ({ onSelect }) => {
  const [meals, setMeals] = useState([]);
  const [categoriaActiva, setCategoriaActiva] = useState("Todas");

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        // Ejemplo: traer todas (puedes personalizar por categoría real)
        const url = "https://www.themealdb.com/api/json/v1/1/search.php?s=";
        const res = await axios.get(url);
        setMeals(res.data.meals || []);
      } catch (err) {
        console.error("Error al traer recetas:", err);
      }
    };
    fetchMeals();
  }, []);

  const filtrar = (cat) => {
    setCategoriaActiva(cat);
    // Podés hacer lógica de filtrado acá si querés categorías reales
  };

  const recetasSemana = meals.slice(0, 4); // primeras 3 recetas destacadas

  return (
    <div className={customCss.recetasPage}>
      <h2>Recetas de la Semana</h2>
      <div className={customCss.recetasSemana}>
        {recetasSemana.map((meal) => (
          <div
            className={customCss.cardSemana}
            key={meal.idMeal}
            onClick={() => onSelect(meal)}
          >
            <img src={meal.strMealThumb} alt={meal.strMeal} />
            <div className={customCss.overlay}>
              <p>{meal.strMeal}</p>
              <span>400 Cal</span>
            </div>
          </div>
        ))}
      </div>

      <h2>Todas las recetas</h2>
      <div className={customCss.filtros}>
        {categorias.map((cat) => (
          <button
            key={cat}
            className={categoriaActiva === cat ? "activo" : ""}
            onClick={() => filtrar(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className={customCss.listaRecetas}>
        {meals.map((meal) => (
          <div
            className={customCss.cardLista}
            key={meal.idMeal}
            onClick={() => onSelect(meal)}
          >
            <img src={meal.strMealThumb} alt={meal.strMeal} />
            <div className={customCss.info}>
              <h4>{meal.strMeal}</h4>
              <p>380 Cal</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecetasPage;
