import React, { useContext, useEffect, useState } from "react";
import customCss from "./Rutinas.module.css";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import Select from "react-select";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const Rutinas = () => {
  const [rutinas, setRutinas] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [filtroDuracion, setFiltroDuracion] = useState("Todas");
  const [filtroNivel, setFiltroNivel] = useState("Todas");
  const [verTodoMobile, setVerTodoMobile] = useState(false);
  const { user, isPro } = useContext(AuthContext);
  const navigate = useNavigate();

  // Para modal crear/editar rutina + ejercicios
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingRoutine, setEditingRoutine] = useState(null);
  const [ejerciciosState, setEjerciciosState] = useState([
    { nombre: "", img: "" },
  ]);

  const [rutinaImage, setRutinaImage] = useState(null);
  const [ejerciciosFiles, setEjerciciosFiles] = useState([]);

  useEffect(() => {
    fetchRutinas();
  }, []);

  // Traer rutinas (simplificado)
  const fetchRutinas = async () => {
    try {
      const res = await axios.get("http://localhost:3000/rutinas");
      setRutinas(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleEjercicioFileChange = (index, file) => {
    const newFiles = [...ejerciciosFiles];
    newFiles[index] = file;
    setEjerciciosFiles(newFiles);
  };

  // Filtrado rutinas (sin cambios)
  const rutinasFiltradas = rutinas.filter((rut) => {
    const matchBusqueda =
      rut.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      (rut.musculo?.toLowerCase() || "").includes(busqueda.toLowerCase());

    const matchDuracion =
      filtroDuracion === "Todas" ||
      (filtroDuracion === "Breve" && rut.duracion <= 20) ||
      (filtroDuracion === "Casual" &&
        rut.duracion > 20 &&
        rut.duracion <= 45) ||
      (filtroDuracion === "Intensa" && rut.duracion > 45);

    const matchNivel = filtroNivel === "Todas" || rut.nivel === filtroNivel;

    return matchBusqueda && matchDuracion && matchNivel;
  });

  // Ver detalle rutina
  const verDetalle = (rutina) => {
    const isUserPro = isPro;

    if (rutina.esPro && !isUserPro) {
      return navigate("/prolock");
    }

    navigate(`/rutinas/${rutina.id}`);
  };

  // Abrir modal para crear o editar rutina completa
  const abrirModal = async (rutina = null) => {
    setEditingRoutine(rutina);
    if (rutina) {
      // Traer ejercicios del backend para la rutina seleccionada
      try {
        const res = await axios.get(
          `http://localhost:3000/detalle-rutina/rutina/${rutina.id}`
        );
        setEjerciciosState(
          res.data.length > 0
            ? res.data.map((e) => ({ nombre: e.nombre, img: e.img }))
            : [{ nombre: "", img: "" }]
        );
      } catch (error) {
        console.error(error);
        setEjerciciosState([{ nombre: "", img: "" }]);
      }
    } else {
      // Crear nuevo, limpiar ejercicios
      setEjerciciosState([{ nombre: "", img: "" }]);
    }
    setShowCreateModal(true);
  };

  // Guardar rutina completa (crear o editar)
  const handleSave = async () => {
    const rutinaData = {
      nombre: document.getElementById("nombre").value,
      duracion: Number(document.getElementById("duracion").value),
      nivel: document.getElementById("nivel").value,
      esPro: document.getElementById("esPro").checked,
      // No mandes imagen aquí, la mandamos como archivo
    };

    const ejerciciosData = ejerciciosState.filter(
      (e) => e.nombre.trim() !== ""
    );

    const formData = new FormData();

    // Convertimos objetos a JSON string para mandarlos como texto
    formData.append("rutina", JSON.stringify(rutinaData));
    formData.append("ejercicios", JSON.stringify(ejerciciosData));

    // Imagen rutina como primer archivo (si hay)
    if (rutinaImage) {
      formData.append("imagenes", rutinaImage);
    }

    // Imágenes ejercicios
    ejerciciosFiles.forEach((file) => {
      if (file) formData.append("imagenes", file);
    });

    try {
      if (editingRoutine) {
        await axios.put(
          `http://localhost:3000/rutinas/completa/${editingRoutine.id}`,
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );
      } else {
        await axios.post("http://localhost:3000/rutinas/completa", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      setShowCreateModal(false);
      fetchRutinas();
      await Swal.fire({
        title: "Rutina guardada correctamente",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error(error);
      Swal.fire({
        title: "Error al guardar rutina",
        icon: "error",
        confirmButtonText: "Aceptar",
      });
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "¿Seguro que deseas eliminar esta rutina?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (!result.isConfirmed) return;

    try {
      await axios.delete(`http://localhost:3000/rutinas/completa/${id}`);
      fetchRutinas();

      await Swal.fire({
        title: "Rutina eliminada",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error(error);
      Swal.fire({
        title: "Error al eliminar rutina",
        icon: "error",
        confirmButtonText: "Aceptar",
      });
    }
  };

  // Actualizar ejercicios en el estado
  const handleEjercicioChange = (index, campo, valor) => {
    const nuevosEjercicios = [...ejerciciosState];
    nuevosEjercicios[index][campo] = valor;
    setEjerciciosState(nuevosEjercicios);
  };

  // Agregar nuevo ejercicio vacío
  const agregarEjercicio = () => {
    setEjerciciosState([...ejerciciosState, { nombre: "", img: "" }]);
  };

  // Quitar ejercicio por índice
  const eliminarEjercicio = (index) => {
    const nuevosEjercicios = ejerciciosState.filter((_, i) => i !== index);
    setEjerciciosState(nuevosEjercicios);
  };

  return (
    <div className={customCss.padre}>
      <div className={customCss.header}>
        <h2>Explora rutinas</h2>
        <div className={customCss.filtrado}>
          <input
            type="search"
            placeholder="🔎 Buscar por musculo o nombre..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          <Select
            options={[
              { value: "Todas", label: "Duración" },
              { value: "Breve", label: "Breve" },
              { value: "Casual", label: "Casual" },
              { value: "Intensa", label: "Intensa" },
            ]}
            value={{
              value: filtroDuracion,
              label: filtroDuracion === "Todas" ? "Duración" : filtroDuracion,
            }}
            onChange={(op) => setFiltroDuracion(op.value)}
            classNamePrefix="select"
            className={customCss.selectReact}
          />
          <Select
            options={[
              { value: "Todas", label: "Nivel" },
              { value: "Principiante", label: "Principiante" },
              { value: "Intermedio", label: "Intermedio" },
              { value: "Avanzado", label: "Avanzado" },
            ]}
            value={{
              value: filtroNivel,
              label: filtroNivel === "Todas" ? "Nivel" : filtroNivel,
            }}
            onChange={(op) => setFiltroNivel(op.value)}
            classNamePrefix="select"
            className={customCss.selectReact}
          />
        </div>
        <h3>Planes destacados</h3>
      </div>

      {user?.role === "ADMIN" && (
        <button
          onClick={() => abrirModal(null)}
          className={customCss.createRutina}
        >
          Crear rutina
        </button>
      )}

      {/* ---- MOBILE: CARRUSEL + BOTÓN VER TODO ---- */}
      <div className={customCss.mobileOnly}>
        {!verTodoMobile && (
          <>
            <Swiper
              modules={[Navigation]}
              spaceBetween={20}
              slidesPerView={1.2}
              className={customCss.swiper}
            >
              {rutinasFiltradas.map((rutina) => (
                <SwiperSlide key={rutina.id}>
                  <div className={customCss.card}>
                    <img
                      src={`http://localhost:3000${rutina.imagen}`}
                      alt={rutina.nombre}
                    />
                    <h3>{rutina.nombre}</h3>
                    <p>
                      {rutina.duracion} min • {rutina.nivel}
                    </p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <button
              className={customCss.verTodoBtn}
              onClick={() => setVerTodoMobile(true)}
            >
              Ver todas las rutinas
            </button>
          </>
        )}
        {verTodoMobile && (
          <div className={customCss.grid}>
            {rutinasFiltradas.map((rutina) => (
              <div className={customCss.card} key={rutina.id}>
                <img src={`http://localhost:3000${rutina.imagen}`} alt="" />
                <h3>{rutina.nombre}</h3>
              </div>
            ))}
            <button
              className={customCss.volverBtn}
              onClick={() => setVerTodoMobile(false)}
            >
              Volver
            </button>
          </div>
        )}
      </div>

      {showCreateModal && (
        <div
          className={customCss.modalBackground}
          onClick={() => setShowCreateModal(false)}
        >
          <div
            className={customCss.modal}
            style={{ maxHeight: "90vh", overflowY: "auto" }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2>{editingRoutine ? "Editar rutina" : "Crear rutina"}</h2>

            <label className={customCss.labelCreate}>Nombre</label>
            <input
              type="text"
              defaultValue={editingRoutine?.nombre || ""}
              id="nombre"
              className={customCss.inpCreate}
            />

            <label className={customCss.labelCreate}>Duración (min)</label>
            <input
              type="number"
              defaultValue={editingRoutine?.duracion || ""}
              id="duracion"
              className={customCss.inpCreate}
            />

            <label className={customCss.labelCreate}>Nivel</label>
            <select
              defaultValue={editingRoutine?.nivel || ""}
              id="nivel"
              className={customCss.selectCreate}
            >
              <option>Principiante</option>
              <option>Intermedio</option>
              <option>Avanzado</option>
            </select>

            <label className={customCss.labelCreate}>Imagen</label>
            <input
              type="file"
              onChange={(e) => setRutinaImage(e.target.files[0])}
            />

            <label className={customCss.checkboxLabel}>
              <input
                type="checkbox"
                defaultChecked={editingRoutine?.esPro || false}
                id="esPro"
                className={customCss.check}
              />
              ¿Es PRO?
            </label>

            <div className={customCss.padreEjerc}>
              <h3>Ejercicios</h3>

              {ejerciciosState.map((ejercicio, index) => (
                <div key={index} style={{ marginBottom: "10px" }}>
                  <input
                    type="text"
                    placeholder="Nombre ejercicio"
                    value={ejercicio.nombre}
                    onChange={(e) =>
                      handleEjercicioChange(index, "nombre", e.target.value)
                    }
                    className={customCss.ejercicioInp}
                  />
                  <input
                    type="file"
                    onChange={(e) =>
                      handleEjercicioFileChange(index, e.target.files[0])
                    }
                  />
                  <button
                    onClick={() => eliminarEjercicio(index)}
                    className={customCss.eliminarDetalle}
                  >
                    Eliminar
                  </button>
                </div>
              ))}

              <button
                onClick={agregarEjercicio}
                className={customCss.agregarEjercicio}
              >
                Agregar ejercicio
              </button>
            </div>

            <div className={customCss.modalActions}>
              <button
                onClick={() => setShowCreateModal(false)}
                className={customCss.eliminarBtn}
              >
                Cancelar
              </button>
              <button onClick={handleSave} className={customCss.saveBtn}>
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---- DESKTOP: GRID COMPLETO ---- */}
      <div className={customCss.desktopGrid}>
        {rutinasFiltradas.map((rutina) => {
          const isPro = rutina.esPro;
          const isUserPro = isPro;

          return (
            <div
              key={rutina.id}
              className={`${customCss.card} ${isPro ? customCss.cardPro : ""}`}
            >
              <img
                src={`http://localhost:3000${rutina.imagen}`}
                alt={rutina.nombre}
              />

              {isPro && !isUserPro && (
                <div className={customCss.proBadge}>PRO 🔒</div>
              )}

              {/* --- BOTONES ADMIN --- */}
              {user?.role === "ADMIN" && (
                <div className={customCss.adminButtons}>
                  <button
                    className={customCss.editBtn}
                    onClick={() => abrirModal(rutina)}
                  >
                    Editar
                  </button>

                  <button
                    className={customCss.deleteBtn}
                    onClick={() => handleDelete(rutina.id)}
                  >
                    Eliminar
                  </button>
                </div>
              )}

              <div
                className={customCss.cardOverlay}
                onClick={() => verDetalle(rutina)}
              >
                <h3>{rutina.nombre}</h3>
                <p>
                  {rutina.duracion} min • {rutina.nivel}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Rutinas;
