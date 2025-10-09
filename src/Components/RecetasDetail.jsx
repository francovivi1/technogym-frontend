import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import customCss from "./RecetasDetail.module.css"

const RecetasDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [meal, setMeal] = useState(null);
  const [traduccion, setTraduccion] = useState("");

  useEffect(() => {
    const fetchMeal = async () => {
      try {
        const res = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        const data = res.data.meals[0];
        setMeal(data);

        if (data?.strInstructions) {
          const traduccionRes = await axios.post(
  "https://libretranslate.com/translate",
  {
    q: data.strInstructions,
    source: "en",
    target: "es",
    format: "text"
  },
  {
    headers: { "Content-Type": "application/json" }
  }
);
          setTraduccion(traduccionRes.data.translatedText);
        }
      } catch (err) {
        console.error("Error al obtener detalle:", err);
      }
    };

    fetchMeal();
  }, [id]);

  if (!meal) return <p>Cargando...</p>;

  return (
    <div className={customCss.detalle}>
      <button onClick={() => navigate(-1)}>← Volver</button>
      <h2>{meal.strMeal}</h2>
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <p><strong>Origen:</strong> {meal.strArea}</p>
      <p><strong>Categoría:</strong> {meal.strCategory}</p>

      <h3>Ingredientes:</h3>
      <ul>
        {Array.from({ length: 20 }, (_, i) => i + 1)
          .map((num) => meal[`strIngredient${num}`])
          .filter((ing) => ing && ing.trim() !== "")
          .map((ing, idx) => <li key={idx}>{ing}</li>)}
      </ul>

      <h3>Instrucciones</h3>
      <p>{traduccion || meal.strInstructions}</p>
    </div>
  );
};

export default RecetasDetail;