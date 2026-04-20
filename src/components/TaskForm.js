import React, { useEffect, useState } from "react";

function TaskForm({ addTask, updateTask, editingTask }) {
  // Local form state
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  // Fill form when editing
  useEffect(() => {
    if (editingTask) {
      setName(editingTask.name);
      setDescription(editingTask.description);
    } else {
      setName("");
      setDescription("");
    }
  }, [editingTask]);

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!name.trim() || !description.trim()) {
      setError("Both task name and description are required.");
      return;
    }

    if (editingTask) {
      updateTask({
        ...editingTask,
        name,
        description,
      });
    } else {
      addTask({ name, description });
    }

    // Reset form after submit
    setName("");
    setDescription("");
    setError("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>{editingTask ? "Edit Task" : "Add New Task"}</h2>

      {error && <p className="error-message">{error}</p>}

      <input
        type="text"
        placeholder="Enter task name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <textarea
        placeholder="Enter task description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      ></textarea>

      <button type="submit">
        {editingTask ? "Update Task" : "Add Task"}
      </button>
    </form>
  );
}

export default TaskForm;