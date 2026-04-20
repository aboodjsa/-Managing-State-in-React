import React, { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  // State for storing all tasks
  const [tasks, setTasks] = useState([]);

  // State for tracking task being edited
  const [editingTask, setEditingTask] = useState(null);

  // Load tasks from localStorage when app starts
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(savedTasks);
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add new task
  const addTask = (task) => {
    const newTask = {
      id: Date.now(),
      name: task.name,
      description: task.description,
      completed: false,
    };

    setTasks([...tasks, newTask]);
  };

  // Update existing task
  const updateTask = (updatedTask) => {
    const updatedTasks = tasks.map((task) =>
      task.id === updatedTask.id ? updatedTask : task
    );

    setTasks(updatedTasks);
    setEditingTask(null);
  };

  // Delete task with confirmation
  const deleteTask = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (confirmDelete) {
      const filteredTasks = tasks.filter((task) => task.id !== id);
      setTasks(filteredTasks);
    }
  };

  // Toggle completed status
  const toggleComplete = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );

    setTasks(updatedTasks);
  };

  // Start editing
  const editTask = (task) => {
    setEditingTask(task);
  };

  return (
    <div className="app-container">
      <h1>To-Do List Application</h1>
      <p className="subtitle">Manage your tasks easily with React state</p>

      <TaskForm
        addTask={addTask}
        updateTask={updateTask}
        editingTask={editingTask}
      />

      <TaskList
        tasks={tasks}
        onEdit={editTask}
        onDelete={deleteTask}
        onToggleComplete={toggleComplete}
      />
    </div>
  );
}

export default App;