import React from "react";
import "./tareas.css"   

const TareaModal = ({ tarea, cerrarModal }) => {
  return (
    <div className="card card2">
      <h2>Detalles de la tarea</h2>
      <p>ID: {tarea.id}</p>
      <p>Descripción: {tarea.descripcion}</p>
      <p>Estado: {tarea.completada ? "Completada" : "Incompleta"}</p>
      <button onClick={cerrarModal}>Cerrar</button>
    </div>
  );
};

export default TareaModal;