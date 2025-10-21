import React, { useState } from "react";
import axios from "axios";
import customCss from "./CalculadoraAlimentos.module.css";

const CalculadoraAlimentos = () => {
  const [ingrediente, setIngrediente] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [unidad, setUnidad] = useState("g");
  const [lista, setLista] = useState([]);
  const [resultado, setResultado] = useState(null);
  const [porciones, setPorciones] = useState(1);
  const [error, setError] = useState("");

  const agregarIngrediente = () => {
    if (!ingrediente || !cantidad) return;
    setLista([...lista, { ingrediente, cantidad: parseFloat(cantidad), unidad }]);
    setIngrediente("");
    setCantidad("");
    setUnidad("g");
  };

  const calcular = async () => {
    setError("");
    try {
      const res = await axios.post("http://localhost:3000/ingredientes/calcular", { lista });
      setResultado(res.data);
    } catch (err) {
      console.error(err);
      setError("Error al calcular. Verificá el backend.");
    }
  };

  const resultadoPorPorcion = resultado
    ? Object.fromEntries(Object.entries(resultado).map(([k, v]) => [k, v / porciones]))
    : null;

  return (
    <div className={customCss.wrapper}>
      <div className={customCss.card}>
        <h2 className={customCss.titulo}>Calculadora Nutricional</h2>

        <h4 className={customCss.subtitulo}>Ingredientes</h4>

        <div className={customCss.inputRow}>
          <input
            type="text"
            placeholder="Ingrediente (ej: avena)"
            value={ingrediente}
            onChange={(e) => setIngrediente(e.target.value)}
            className={customCss.inputIngrediente}
          />
          <div className={customCss.cantidadGroup}>
            <input
              type="number"
              placeholder="Cantidad"
              value={cantidad}
              onChange={(e) => setCantidad(e.target.value)}
              className={customCss.inputCantidad}
            />
            <select
              value={unidad}
              onChange={(e) => setUnidad(e.target.value)}
              className={customCss.selectUnidad}
            >
              <option value="g">g</option>
              <option value="ml">ml</option>
              <option value="u">u</option>
            </select>
          </div>
        </div>

        <button onClick={agregarIngrediente} className={customCss.btnAgregar}>
          + Agregar ingrediente
        </button>

        <ul className={customCss.lista}>
          {lista.map((item, i) => (
            <li key={i}>
              Ingrediente: <b>{item.ingrediente}</b> — Cantidad:{" "}
              <b>
                {item.cantidad}
                {item.unidad}
              </b>
            </li>
          ))}
        </ul>

        <button onClick={calcular} className={customCss.btnCalcular}>
          CALCULAR
        </button>
      </div>

      {error && <p className={customCss.error}>{error}</p>}

      {resultado && (
        <div className={customCss.resultadosContainer}>
          <div className={customCss.resultadoCol}>
            <h3>Resultado total:</h3>
            <p>-Calorías: {resultado.calorias.toFixed(0)} kcal</p>
            <p>-Carbohidratos: {resultado.carbohidratos.toFixed(1)} g</p>
            <p>-Proteínas: {resultado.proteinas.toFixed(1)} g</p>
            <p>-Grasas: {resultado.grasas.toFixed(1)} g</p>
            <p>-Fibra: {resultado.fibra.toFixed(1)} g</p>
            <p>-Azúcares: {resultado.azucares.toFixed(1)} g</p>
          </div>

          <div className={customCss.opcionesCol}>
            <h3>Opciones:</h3>
            <label>Porciones: </label>
            <input
              type="number"
              min="1"
              value={porciones}
              onChange={(e) => setPorciones(e.target.value)}
              className={customCss.inputPorciones}
            />
            <p className={customCss.resultadoPorcion}>
              Resultado por porción: <br />
              {resultadoPorPorcion.calorias.toFixed(0)} kcal |{" "}
              {resultadoPorPorcion.proteinas.toFixed(1)} g Prot |{" "}
              {resultadoPorPorcion.carbohidratos.toFixed(1)} g Carb |{" "}
              {resultadoPorPorcion.grasas.toFixed(1)} g G |{" "}
              {resultadoPorPorcion.fibra.toFixed(1)} Fib |{" "}
              {resultadoPorPorcion.azucares.toFixed(1)} A
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalculadoraAlimentos;
