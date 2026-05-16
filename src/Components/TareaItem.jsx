import React from "react";
import "./tareas.css"   

const TareaItem = ({ tarea, toggleTask, abrirModal }) => {
  return (
    <div key={tarea.id} className="tareas">
      <span>
        {tarea.descripcion} - {tarea.completada ? "Completada" : "Incompleta"}
      </span>
      <div role="group">
        <button className="btn btn-success" onClick={() => toggleTask(tarea.id)}>Chequear tarea</button>
        <button className="btn btn-dark" onClick={() => abrirModal(tarea.id)}>Ver detalles</button>
      </div>
    </div>
  );
};

export default TareaItem;