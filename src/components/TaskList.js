import React from "react";
import TaskItem from "./TaskItem";

function TaskList({ tasks, onEdit, onDelete, onToggleComplete }) {
  return (
    <div className="task-list">
      <h2>Task List</h2>

      {tasks.length === 0 ? (
        <p className="empty-message">No tasks yet. Add one above.</p>
      ) : (
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            onToggleComplete={onToggleComplete}
          />
        ))
      )}
    </div>
  );
}

export default TaskList;