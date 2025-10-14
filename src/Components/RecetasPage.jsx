import React, { useEffect, useState } from "react";
import axios from "axios";
import customCss from "./RecetasPage.module.css";

// 🔹 Categorías visibles (en español)
const categorias = [
  "Todas",
  "Desayuno",
  "Harinas",
  "Almuerzo",
  "Merienda",
  "Cena",
];

// 🔹 Mapeo entre categorías en español y las de TheMealDB
const categoriasMap = {
  Todas: "",
  Desayuno: "Breakfast",
  Colación: "Dessert", // no hay “Snack”, usamos “Dessert” como ejemplo
  Almuerzo: "Beef",
  Merienda: "Vegetarian",
  Cena: "Seafood",
};

const RecetasPage = ({ onSelect }) => {
  const [meals, setMeals] = useState([]);
  const [categoriaActiva, setCategoriaActiva] = useState("Todas");

  // 🔹 Cargar todas las recetas al iniciar
  useEffect(() => {
    fetchMeals();
  }, []);

  const fetchMeals = async (categoria = "") => {
    try {
      const url = categoria
        ? `https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoria}`
        : "https://www.themealdb.com/api/json/v1/1/search.php?s=";
      const res = await axios.get(url);
      setMeals(res.data.meals || []);
    } catch (err) {
      console.error("Error al traer recetas:", err);
    }
  };

  // 🔹 Cuando el usuario hace clic en una categoría
  const filtrar = (cat) => {
    setCategoriaActiva(cat);
    const apiCat = categoriasMap[cat];
    fetchMeals(apiCat);
  };

  const recetasSemana = meals.slice(0, 4); // las primeras 4 destacadas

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
            className={categoriaActiva === cat ? customCss.activo : ""}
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