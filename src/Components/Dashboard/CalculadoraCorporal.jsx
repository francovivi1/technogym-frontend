import React, { useState } from "react";
import axios from "axios";
import customCss from "./calculadoraCorporal.module.css";

const CalculadoraCorporal = () => {
  const [form, setForm] = useState({
    sexo: "",
    edad: "0",
    pesoKg: "0",
    pesoGr: "0",
    altura: "0",
    actividad: "",
    objetivo: "",
  });
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const calcular = async () => {
    setError("");

    const pesoTotal =
      parseFloat(form.pesoKg || 0) + parseFloat(form.pesoGr || 0) / 1000;

    try {
      const res = await axios.post("http://localhost:3000/calculadora/corporal", {
        userId: 1,
        sexo: form.sexo,
        edad: form.edad,
        peso: pesoTotal,
        altura: form.altura,
        actividad: form.actividad,
        objetivo: form.objetivo,
        calorias: 0,
      });
      setResultado(res.data.data);
    } catch (err) {
      console.error(err);
      setError("Error al calcular. Verificá el backend.");
    }
  };

  const edades = Array.from({ length: 66 }, (_, i) => i + 15);
  const pesosKg = Array.from({ length: 111 }, (_, i) => i + 40);
  const pesosGr = [0, 100, 200, 300, 400, 500, 600, 700, 800, 900];
  const alturas = Array.from({ length: 71 }, (_, i) => i + 140);

  return (
    <div className={customCss.wrapper}>
      {/* Formulario siempre a la izquierda */}
      <div className={customCss.card}>
        <h2 className={customCss.titulo}>Calculadora Corporal</h2>

        <div className={customCss.formContainer}>
          <label className={customCss.label}>Sexo</label>
          <select
            name="sexo"
            value={form.sexo}
            onChange={handleChange}
            className={customCss.select}
          >
            <option value="">Seleccionar...</option>
            <option value="M">Masculino</option>
            <option value="F">Femenino</option>
          </select>

          <label className={customCss.label}>Peso</label>
          <div className={customCss.pesoContainer}>
            <select
              name="pesoKg"
              value={form.pesoKg}
              onChange={handleChange}
              className={customCss.select}
            >
              <option value="">Kg</option>
              {pesosKg.map((peso) => (
                <option key={peso} value={peso}>
                  {peso} kg
                </option>
              ))}
            </select>

            <select
              name="pesoGr"
              value={form.pesoGr}
              onChange={handleChange}
              className={customCss.select}
            >
              <option value="">Gr</option>
              {pesosGr.map((gramo) => (
                <option key={gramo} value={gramo}>
                  {gramo} g
                </option>
              ))}
            </select>
          </div>

          <label className={customCss.label}>Edad</label>
          <select
            name="edad"
            value={form.edad}
            onChange={handleChange}
            className={customCss.select}
          >
            <option value="0">Seleccionar...</option>
            {edades.map((edad) => (
              <option key={edad} value={edad}>
                {edad} años
              </option>
            ))}
          </select>

          <label className={customCss.label}>Altura</label>
          <select
            name="altura"
            value={form.altura}
            onChange={handleChange}
            className={customCss.select}
          >
            <option value="0">Seleccionar...</option>
            {alturas.map((altura) => (
              <option key={altura} value={altura}>
                {altura} cm
              </option>
            ))}
          </select>

          <label className={customCss.label}>Actividad</label>
          <select
            name="actividad"
            value={form.actividad}
            onChange={handleChange}
            className={customCss.select}
          >
            <option value="">Seleccionar...</option>
            <option value="sedentario">Sedentario</option>
            <option value="ligera">Ligera</option>
            <option value="moderada">Moderada</option>
            <option value="muy activo">Muy Activo</option>
          </select>

          <label className={customCss.label}>Objetivo</label>
          <select
            name="objetivo"
            value={form.objetivo}
            onChange={handleChange}
            className={customCss.select}
          >
            <option value="">Seleccionar...</option>
            <option value="deficit">Déficit calórico</option>
            <option value="mantenimiento">Mantenimiento</option>
            <option value="volumen">Volumen</option>
          </select>

          <button onClick={calcular} className={customCss.btnCalcular}>
            CALCULAR
          </button>

          {error && <p className={customCss.error}>{error}</p>}
        </div>
      </div>

      {/* Resultados siempre a la derecha */}
      <div className={customCss.resultadosContainer}>
        <div className={customCss.resultadoCard}>
          {resultado ? (
            <>
              <h3>Resultado</h3>
              <p>
                Calorías diarias necesarias: <b>{resultado.calorias.toFixed(0)}</b> kcal
              </p>
              <p>
                Objetivo: <b>{resultado.objetivo}</b>
              </p>

              {(() => {
                const calorias = resultado.calorias;
                const objetivo = resultado.objetivo.toLowerCase();

                let porcProte = 0.3;
                let porcCarb = 0.45;
                let porcGrasa = 0.25;

                if (objetivo.includes("déficit") || objetivo.includes("deficit")) {
                  porcProte = 0.35;
                  porcCarb = 0.4;
                  porcGrasa = 0.25;
                } else if (objetivo.includes("volumen")) {
                  porcProte = 0.25;
                  porcCarb = 0.55;
                  porcGrasa = 0.2;
                }

                const prote = (calorias * porcProte) / 4;
                const carbos = (calorias * porcCarb) / 4;
                const grasas = (calorias * porcGrasa) / 9;

                return (
                  <div className={customCss.macroContainer}>
                    <h4>Distribución de macronutrientes:</h4>
                    <p>Proteínas: <b>{prote.toFixed(0)} g</b></p>
                    <p>Carbohidratos: <b>{carbos.toFixed(0)} g</b></p>
                    <p>Grasas: <b>{grasas.toFixed(0)} g</b></p>
                  </div>
                );
              })()}
            </>
          ) : (
            <>
              <h3>Resultado</h3>
              <p>Calorías diarias necesarias: <b>0</b> kcal</p>
              <p>Objetivo: <b>-</b></p>
              <div className={customCss.macroContainer}>
                <h4>Distribución de macronutrientes:</h4>
                <p>Proteínas: <b>0 g</b></p>
                <p>Carbohidratos: <b>0 g</b></p>
                <p>Grasas: <b>0 g</b></p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CalculadoraCorporal;
