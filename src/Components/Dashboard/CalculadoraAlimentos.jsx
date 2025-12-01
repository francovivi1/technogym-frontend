import React, { useState, useEffect } from "react";
import axios from "axios";
import customCss from "./CalculadoraAlimentos.module.css";
import Select from "react-select";
import { API_URL } from "../../api";

const CalculadoraAlimentos = () => {
  const [ingredientesDisponibles, setIngredientesDisponibles] = useState([]);
  const [ingrediente, setIngrediente] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [unidad, setUnidad] = useState("g");
  const [lista, setLista] = useState([]);
  const [resultado, setResultado] = useState(null);
  const [porciones, setPorciones] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchIngredientes = async () => {
      try {
        const res = await axios.get(`${API_URL}/ingredientes`);
        const opciones = res.data.map((ing) => ({
          value: ing.nombre,
          label: ing.nombre.charAt(0).toUpperCase() + ing.nombre.slice(1),
        }));
        setIngredientesDisponibles(opciones);
      } catch (err) {
        console.error("Error al cargar ingredientes:", err);
        setError("No se pudieron cargar los ingredientes");
      }
    };
    fetchIngredientes();
  }, []);

  const agregarIngrediente = () => {
    if (!ingrediente || !cantidad) return;
    setLista([
      ...lista,
      { ingrediente, cantidad: parseFloat(cantidad), unidad },
    ]);
    setIngrediente("");
    setCantidad("");
    setUnidad("g");
  };

  const eliminarIngrediente = (index) => {
    setLista(lista.filter((_, i) => i !== index));
  };

  const calcular = async () => {
    setError("");
    try {
      const res = await axios.post(
        `${API_URL}/ingredientes/calcular`,
        { lista }
      );
      setResultado(res.data);
    } catch (err) {
      console.error(err);
      setError("Error al calcular. Verificá el backend.");
    }
  };

  const resultadoPorPorcion = resultado
    ? Object.fromEntries(
        Object.entries(resultado).map(([k, v]) => [k, v / porciones])
      )
    : null;

    const selectStyles = {
    control: (base) => ({
      ...base,
      padding: "2px",
      borderRadius: "6px",
      borderColor: "#dee2e6",
      boxShadow: "none",
      fontSize: "0.95rem",
      fontWeight: 500,
      ":hover": { borderColor: "#000" },
    }),
    menu: (base) => ({ ...base, fontSize: "0.95rem", color: "black" }),
  };

  return (
    <div className={customCss.wrapper}>
      <div className={customCss.card}>
        <h2 className={customCss.titulo}>Calculadora Nutricional</h2>

        <div className={customCss.formContainer}>
          <label className={customCss.label}>Ingrediente</label>
          <div className={customCss.inputRow}>
            <div className={customCss.selectContainer}>
              <Select
              styles={selectStyles}
                options={ingredientesDisponibles}
                value={
                  ingrediente
                    ? { value: ingrediente, label: ingrediente }
                    : null
                }
                onChange={(option) =>
                  setIngrediente(option ? option.value : "")
                }
                placeholder="Seleccionar ingrediente..."
                isSearchable
                classNamePrefix="select"
              />
            </div>
          </div>

          <label className={customCss.label}>Cantidad</label>
          <div className={customCss.cantidadRow}>
            <input
              type="number"
              placeholder="Cantidad"
              value={cantidad}
              onChange={(e) => setCantidad(e.target.value)}
              className={customCss.inputCantidad}
            />
            <Select
            styles={selectStyles}
  value={{
    value: unidad,
    label:
      unidad === "g"
        ? "gramos (g)"
        : unidad === "ml"
        ? "mililitros (ml)"
        : "unidad (u)",
  }}
  onChange={(opt) => setUnidad(opt.value)}
  options={[
    { value: "g", label: "gramos (g)" },
    { value: "ml", label: "mililitros (ml)" },
    { value: "u", label: "unidad (u)" },
  ]}
  classNamePrefix="unidad"
  className={customCss.selectUnidad}
/>
          </div>

          <button onClick={agregarIngrediente} className={customCss.btnAgregar}>
            + Agregar ingrediente
          </button>
        </div>

        {lista.length > 0 && (
          <ul className={customCss.lista}>
            {lista.map((item, i) => (
              <li key={i} className={customCss.itemIngrediente}>
                <span className={customCss.itemTexto}>
                  <b>{item.ingrediente}</b> — {item.cantidad}
                  {item.unidad}
                </span>
                <button
                  onClick={() => eliminarIngrediente(i)}
                  className={customCss.btnEliminar}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}

        <button onClick={calcular} className={customCss.btnCalcular}>
          CALCULAR
        </button>
      </div>

      {error && <p className={customCss.error}>{error}</p>}

      {resultado && (
        <div className={customCss.resultadosContainer}>
          <div className={customCss.resultadoCard}>
            <h3>Total del plato</h3>
            <p>
              <b>{(resultado.calorias ?? 0).toFixed(0)}</b> kcal
            </p>
            <p>Proteínas: {(resultado.proteinas ?? 0).toFixed(1)} g</p>
            <p>Carbohidratos: {(resultado.carbohidratos ?? 0).toFixed(1)} g</p>
            <p>Grasas: {(resultado.grasas ?? 0).toFixed(1)} g</p>
            <p>Fibra: {(resultado.fibra ?? 0).toFixed(1)} g</p>
            <p>Azúcares: {(resultado.azucares ?? 0).toFixed(1)} g</p>
          </div>

          <div className={customCss.resultadoCard}>
            <h3>Por porción</h3>
            <label className={customCss.porcionesLabel}>Porciones: </label>
            <input
              type="number"
              min="1"
              value={porciones}
              onChange={(e) => setPorciones(e.target.value)}
              className={customCss.inputPorciones}
            />
            <p>
              <b>{(resultadoPorPorcion.calorias || 0).toFixed(0)}</b> kcal |{" "}
              {(resultadoPorPorcion.proteinas || 0).toFixed(1)} g Prot |{" "}
              {(resultadoPorPorcion.carbohidratos || 0).toFixed(1)} g Carb |{" "}
              {(resultadoPorPorcion.grasas || 0).toFixed(1)} g Grasas
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalculadoraAlimentos;
