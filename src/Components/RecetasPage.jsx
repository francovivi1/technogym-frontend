import React, { useEffect, useState } from "react";
import axios from "axios";
import customCss from "./RecetasPage.module.css";
import { useNavigate } from "react-router-dom";

const categorias = ["Todas", "Desayuno", "Harinas", "Almuerzo", "Merienda", "Cena"];

const RecetasPage = () => {
  const navigate = useNavigate();
  const [meals, setMeals] = useState([]);
  const [categoriaActiva, setCategoriaActiva] = useState("Todas");

  useEffect(() => {
    fetchMeals();
  }, []);

  const fetchMeals = async (categoria = "") => {
    try {
      const url =
        categoria && categoria !== "Todas"
          ? `http://localhost:3000/recetas?categoria=${categoria}`
          : "http://localhost:3000/recetas";
      const res = await axios.get(url);
      setMeals(res.data || []);
    } catch (err) {
      console.error("Error al traer recetas:", err);
    }
  };

  const verDetalle = (meal) => {
    navigate(`/recetas/${meal.id}`, { state: { fromView: "recetas" } });
  };

  const filtrar = (cat) => {
    setCategoriaActiva(cat);
    fetchMeals(cat);
  };

  const recetasSemana = meals.slice(0, 4);

  return (
    <div className={customCss.recetasPage}>
      <h2>Recetas de la Semana</h2>
      <div className={customCss.recetasSemana}>
        {recetasSemana.map((meal) => (
          <div
            className={customCss.cardSemana}
            key={meal.id}
            onClick={() => verDetalle(meal)} 
          >
            <img
              src={`http://localhost:3000${meal.imagen}`}
              alt={meal.titulo}
            />
            <div className={customCss.overlay}>
              <p>{meal.titulo}</p>
              <span>{meal.calorias || 400} Cal</span>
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
            key={meal.id}
            onClick={() => verDetalle(meal)}
          >
            <img
              src={`http://localhost:3000${meal.imagen}`}
              alt={meal.titulo}
            />
            <div className={customCss.info}>
              <h4>{meal.titulo}</h4>
              <p>{meal.calorias || 380} Cal</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecetasPage;