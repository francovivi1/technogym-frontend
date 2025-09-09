import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import customCss from "./PanelAdmin.module.css";

const PanelAdmin = () => {
  const [view, setView] = useState("usuarios");
  const [rutinas, setRutinas] = useState([
    { nombre: "Básico", ejercicios: ["Sentadillas", "Abdominales"] },
  ]);
  const [showPopup, setShowPopup] = useState(false);
  const [nuevaRutina, setNuevaRutina] = useState({
    nombre: "",
    ejercicios: [],
  });
   const [rutinaEditando, setRutinaEditando] = useState(null);

   const ejerciciosDisponibles = [
    "Sentadillas",
    "Flexiones",
    "Abdominales",
    "Burpees",
  ];

  // Manejar ESC para cerrar popup
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") cerrarPopup();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleViewChange = (newView) => {
    setView(newView);
  };

  const abrirPopup = (rutina = null) => {
    if (rutina) {
      setNuevaRutina({ ...rutina });
      setRutinaEditando(rutina);
    } else {
      setNuevaRutina({ nombre: "", ejercicios: [] });
      setRutinaEditando(null);
    }
    setShowPopup(true);
  };

  const cerrarPopup = () => {
    setShowPopup(false);
    setNuevaRutina({ nombre: "", ejercicios: [] });
    setRutinaEditando(null);
  };

  const toggleEjercicio = (ejercicio) => {
    setNuevaRutina((prev) => {
      const existe = prev.ejercicios.includes(ejercicio);
      return {
        ...prev,
        ejercicios: existe
          ? prev.ejercicios.filter((e) => e !== ejercicio)
          : [...prev.ejercicios, ejercicio],
      };
    });
  };

  const guardarRutina = () => {
    if (!nuevaRutina.nombre.trim()) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Ingresá un nombre para la rutina.",
      });
      return;
    }

    if (nuevaRutina.ejercicios.length === 0) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Debes seleccionar al menos un ejercicio.",
      });
      return;
    }

    if (rutinaEditando) {
      // Editar rutina existente
      setRutinas((prev) =>
        prev.map((r) =>
          r.nombre === rutinaEditando.nombre ? { ...nuevaRutina } : r
        )
      );
      Swal.fire("Rutina editada!", "", "success");
    } else {
      // Agregar nueva rutina
      setRutinas((prev) => [...prev, nuevaRutina]);
      Swal.fire("Rutina creada!", "", "success");
    }

    cerrarPopup();
  };

  const eliminarRutina = (rutina) => {
    Swal.fire({
      title: `¿Eliminar rutina "${rutina.nombre}"?`,
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Confirmar",
      denyButtonText: `Volver`,
    }).then((result) => {
      if (result.isConfirmed) {
        setRutinas((prev) =>
          prev.filter((r) => r.nombre !== rutina.nombre)
        );
        Swal.fire("Eliminada!", "", "success");
      } else if (result.isDenied) {
        Swal.fire("Rutina no borrada", "", "info");
      }
    });
  };

  const sidebarItems = [
    { id: "usuarios", label: "Usuarios", icon: "user" },
    { id: "planes", label: "Planes", icon: "planes" },
    { id: "rutinas", label: "Rutinas", icon: "rutina" },
  ];

  const getIconSrc = (base, isActive) => {
    return `./icon-${base}-${isActive ? "black" : "white"}.png`;
  };

  return (
    <div className={customCss.containerPadr}>
      {/* Sidebar */}
      <div className={customCss.sidebar}>
        <h2>Panel de Administrador</h2>
        {sidebarItems.map((item) => (
          <button
            key={item.id}
            className={`${customCss.sidebarBtn} ${
              view === item.id ? customCss.active : ""
            }`}
            onClick={() => handleViewChange(item.id)}
          >
            <img
              src={getIconSrc(item.icon, view === item.id)}
              alt={`icono-${item.label.toLowerCase()}`}
            />
            <p>{item.label}</p>
          </button>
        ))}
      </div>

      {/* Main */}
      <div className={customCss.main}>
        {/* Usuarios */}
        {view === "usuarios" && (
          <div id="usuarios">
            <h2>Usuarios</h2>
            <table>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Plan</th>
                  <th>Rutina</th>
                  <th>Creado</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Mateo Pane</td>
                  <td>
                    <select>
                      <option>Básico</option>
                      <option>Básico +</option>
                      <option>A. Total</option>
                    </select>
                  </td>
                  <td>
                    <select>
                      <option>Básico</option>
                      <option>Intermedio</option>
                      <option>Avanzado</option>
                    </select>
                  </td>
                  <td>02/06/2025</td>
                </tr>
                <tr>
                  <td>Franco Vivinetto</td>
                  <td>
                    <select>
                      <option>A. Total</option>
                      <option>Básico</option>
                      <option>Básico +</option>
                    </select>
                  </td>
                  <td>
                    <select>
                      <option>Intermedio</option>
                      <option>Básico</option>
                      <option>Avanzado</option>
                    </select>
                  </td>
                  <td>29/06/2025</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Planes */}
        {view === "planes" && (
          <div id="planes">
            <h2>Planes</h2>
            <p>Aquí iría la sección de planes...</p>
          </div>
        )}

        {/* Rutinas */}
        {view === "rutinas" && (
          <div id="rutinas">
            <h2>Rutinas</h2>
            <table>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th></th>
                  <th></th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {rutinas.map((rutina, index) => (
                  <tr key={index}>
                    <td>{rutina.nombre}</td>
                    <td></td>
                    <td></td>
                    <td className={customCss.iconEdit}>
                      <img
                        className={customCss.editarRutina}
                        src="./edit.png"
                        alt="editar-icon"
                        onClick={() => abrirPopup(rutina)}
                      />
                      <img
                        className={customCss.eliminarRutina}
                        src="./eliminar-rutina.png"
                        alt="eliminar-icon"
                        onClick={() => eliminarRutina(rutina)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className={customCss.addIcon} onClick={() => abrirPopup(null)}>
                <img src="./icon-mas.png" alt="signo-mas" />
            </div>

            {showPopup && (
              <div
                id="rutinaForm"
                className={customCss.popup}
                onClick={(e) => e.target === e.currentTarget && cerrarPopup()}
              >
                <div className={customCss.popupContent}>
                  <h3>
                    {rutinaEditando ? "Editar rutina" : "Crear nueva rutina"}
                  </h3>
                  <label>Nombre de la rutina:</label>
                  <input
                    type="text"
                    value={nuevaRutina.nombre}
                    onChange={(e) =>
                      setNuevaRutina({ ...nuevaRutina, nombre: e.target.value })
                    }
                    placeholder="Ej: Intermedio"
                  />

                  <h4>Seleccionar ejercicios:</h4>
                  <div className={customCss.ejerciciosLista}>
                    {ejerciciosDisponibles.map((ejercicio) => (
                      <label key={ejercicio}>
                        <input
                          type="checkbox"
                          checked={nuevaRutina.ejercicios.includes(ejercicio)}
                          onChange={() => toggleEjercicio(ejercicio)}
                        />
                        {ejercicio}
                      </label>
                    ))}
                  </div>

                  <button onClick={guardarRutina}>Guardar</button>
                  <button onClick={() => setShowPopup(false)}>Cancelar</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PanelAdmin;