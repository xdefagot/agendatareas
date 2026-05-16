import React, { useState } from "react";
import './Tareas.css';
import TareaItem from "./TareaItem";
import TareaModal from "./TareaModal";


export const Tareas = () => {
  const [tareas, estadotareas] = useState([
    { id: 1, descripcion: "Compras de la semana", completada: false },
    { id: 2, descripcion: "Orden y limpieza martes y jueves", completada: false },
    { id: 3, descripcion: "Yoga 7 hs semanales", completada: false },
    { id: 4, descripcion: "Bañar mascotas", completada: false },
  ]);

  const [modalAbrir, modalAbierto] = useState(false);
  const [tareaCompleta, tareaCompletada] = useState(null);

  // alternar el estado de completada/incompleta para una tarea - uso de toggle
    const toggleTask = (id) => {
    const nuevasTareas = tareas.map((tarea) => tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea);
    estadotareas(nuevasTareas);
  };

  // modal con informacion
    const abrirModal = (id) => {
    const tarea = tareas.find((it) => it.id === id);
    tareaCompletada(tarea);
    modalAbierto(true);
  };

  // cierro modal
  const cerrarModal = () => {
    modalAbierto(false);
    tareaCompletada(null);
  };

  return (
    <div className="card">
      <h1>Mis tareas</h1>
      {tareas.map((tarea) => (
        <TareaItem
          key={tarea.id}
          tarea={tarea}
          toggleTask={toggleTask}
          abrirModal={abrirModal}
        />
      ))}
      {modalAbrir && (
        <TareaModal tarea={tareaCompleta} cerrarModal={cerrarModal} />
      )}
    </div>
  );
};

export default Tareas;
