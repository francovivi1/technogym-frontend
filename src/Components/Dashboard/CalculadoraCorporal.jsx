import React, { useState } from 'react';
import styles from './calculadoraCorporal.module.css';

const CalculadoraCorporal = () => {
  const [form, setForm] = useState({
    sexo: '',
    edad: '',
    peso: '',
    altura: '',
    actividad: '',
    objetivo: '',
  });

  const [resultado, setResultado] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:3000/calculadora/corporal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          userId: 1,
          calorias: 0, // el backend lo calcula
        }),
      });
      const data = await res.json();
      setResultado(data.data);
    } catch (error) {
      console.error('Error al calcular:', error);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Calculadora corporal</h2>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.row}>
          <label>Sexo</label>
          <select name="sexo" value={form.sexo} onChange={handleChange} required>
            <option value="">Seleccionar</option>
            <option value="M">Masculino</option>
            <option value="F">Femenino</option>
          </select>
        </div>

        <div className={styles.row}>
          <label>Edad</label>
          <input type="number" name="edad" value={form.edad} onChange={handleChange} required />
        </div>

        <div className={styles.row}>
          <label>Peso (kg)</label>
          <input type="number" name="peso" value={form.peso} onChange={handleChange} required />
        </div>

        <div className={styles.row}>
          <label>Altura (cm)</label>
          <input type="number" name="altura" value={form.altura} onChange={handleChange} required />
        </div>

        <div className={styles.row}>
          <label>Actividad</label>
          <select name="actividad" value={form.actividad} onChange={handleChange} required>
            <option value="">Seleccionar</option>
            <option value="sedentaria">Sedentaria</option>
            <option value="ligera">Ligera</option>
            <option value="moderada">Moderada</option>
            <option value="intensa">Intensa</option>
          </select>
        </div>

        <div className={styles.row}>
          <label>Objetivo</label>
          <select name="objetivo" value={form.objetivo} onChange={handleChange} required>
            <option value="">Seleccionar</option>
            <option value="deficit">Déficit calórico</option>
            <option value="mantenimiento">Mantenimiento</option>
            <option value="volumen">Volumen</option>
          </select>
        </div>

        <button type="submit" className={styles.btn}>Calcular</button>
      </form>

      {resultado && (
        <div className={styles.resultado}>
          <h3>Resultado</h3>
          <p>🔥 Calorías diarias necesarias: <strong>{resultado.calorias}</strong> kcal</p>
          <p>Objetivo: <strong>{resultado.objetivo}</strong></p>
        </div>
      )}
    </div>
  );
};

export default CalculadoraCorporal;