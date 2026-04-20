import React from "react";

function TaskItem({ task, onEdit, onDelete, onToggleComplete }) {
  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <div className="task-content" onClick={() => onEdit(task)}>
        <h3>{task.name}</h3>
        <p>{task.description}</p>
      </div>

      <div className="task-actions">
        <button
          className="complete-btn"
          onClick={() => onToggleComplete(task.id)}
        >
          {task.completed ? "Undo" : "Complete"}
        </button>

        <button className="edit-btn" onClick={() => onEdit(task)}>
          Edit
        </button>

        <button className="delete-btn" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;