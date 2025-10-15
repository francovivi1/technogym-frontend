import React from 'react'
import RecetasPage from '../RecetasPage';
import { useNavigate } from 'react-router-dom';

const Nutricion = () => {
  const navigate = useNavigate();

  const handleSelect = (meal) => {
    navigate(`/dashboard/recetas/${meal.id}`);
  };

  return <RecetasPage onSelect={handleSelect} />;
};

export default Nutricion;