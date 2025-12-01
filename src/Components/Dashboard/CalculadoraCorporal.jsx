import React, { useState } from "react";
import axios from "axios";
import Select from "react-select";
import customCss from "./CalculadoraCorporal.module.css";
import { API_URL } from "../../api";

const CalculadoraCorporal = () => {
  const [form, setForm] = useState({
    sexo: "",
    edad: null,
    pesoKg: null,
    pesoGr: null,
    altura: null,
    actividad: "",
    objetivo: "",
  });

  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState("");

  const handleSelectChange = (name, option) => {
    setForm({ ...form, [name]: option ? option.value : "" });
  };

  const calcular = async () => {
    setError("");

    const pesoTotal = parseFloat(form.pesoKg || 0) + parseFloat(form.pesoGr || 0) / 1000;

    try {
      const res = await axios.post(`${API_URL}/calculadora/corporal`, {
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

  const edades = Array.from({ length: 66 }, (_, i) => ({ value: i + 15, label: `${i + 15} años` }));
  const pesosKg = Array.from({ length: 111 }, (_, i) => ({ value: i + 40, label: `${i + 40} kg` }));
  const pesosGr = [0,100,200,300,400,500,600,700,800,900].map((g) => ({ value: g, label: `${g} g` }));
  const alturas = Array.from({ length: 71 }, (_, i) => ({ value: i + 140, label: `${i + 140} cm` }));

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
        <h2 className={customCss.titulo}>Calculadora Corporal</h2>
        <div className={customCss.formContainer}>

          <label className={customCss.label}>Sexo</label>
          <Select
            styles={selectStyles}
            options={[
              { value: "M", label: "Masculino" },
              { value: "F", label: "Femenino" },
            ]}
            placeholder="Seleccionar..."
            onChange={(opt) => handleSelectChange("sexo", opt)}
          />

          <label className={customCss.label}>Peso</label>
          <div className={customCss.pesoContainer}>
            <Select
              styles={selectStyles}
              options={pesosKg}
              placeholder="Kg"
              onChange={(opt) => handleSelectChange("pesoKg", opt)}
            />
            <Select
              styles={selectStyles}
              options={pesosGr}
              placeholder="Gr"
              onChange={(opt) => handleSelectChange("pesoGr", opt)}
            />
          </div>

          <label className={customCss.label}>Edad</label>
          <Select
            styles={selectStyles}
            options={edades}
            placeholder="Seleccionar..."
            onChange={(opt) => handleSelectChange("edad", opt)}
          />

          <label className={customCss.label}>Altura</label>
          <Select
            styles={selectStyles}
            options={alturas}
            placeholder="Seleccionar..."
            onChange={(opt) => handleSelectChange("altura", opt)}
          />

          <label className={customCss.label}>Actividad</label>
          <Select
            styles={selectStyles}
            options={[
              { value: "sedentario", label: "Sedentario" },
              { value: "ligera", label: "Ligera" },
              { value: "moderada", label: "Moderada" },
              { value: "muy activo", label: "Muy Activo" },
            ]}
            placeholder="Seleccionar..."
            onChange={(opt) => handleSelectChange("actividad", opt)}
          />

          <label className={customCss.label}>Objetivo</label>
          <Select
            styles={selectStyles}
            options={[
              { value: "deficit", label: "Déficit calórico" },
              { value: "mantenimiento", label: "Mantenimiento" },
              { value: "volumen", label: "Volumen" },
            ]}
            placeholder="Seleccionar..."
            onChange={(opt) => handleSelectChange("objetivo", opt)}
          />

          <button onClick={calcular} className={customCss.btnCalcular}>CALCULAR</button>
          {error && <p className={customCss.error}>{error}</p>}
        </div>
      </div>

      <div className={customCss.resultadosContainer}>
        <div className={customCss.resultadoCard}>
          {resultado ? (
            <>
              <h3>Resultado</h3>
              <p>Calorías diarias necesarias: <b>{resultado.calorias.toFixed(0)}</b> kcal</p>
              <p>Objetivo: <b>{resultado.objetivo}</b></p>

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