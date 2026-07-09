import React, { createContext, useState, useEffect } from "react";

// Create the context to share state across components
export const TaskContext = createContext();

// Provide state management for tasks and search filtering
export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch initial tasks from the mock server on mount
  useEffect(() => {
    fetch("http://localhost:6001/tasks")
      .then((r) => r.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error("Error fetching tasks:", err));
  }, []);

  // Post a new task to the server and update local state
  function addTask(title) {
    return fetch("http://localhost:6001/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, completed: false }),
    })
      .then((r) => r.json())
      .then((newTask) => {
        setTasks((prevTasks) => [...prevTasks, newTask]);
      })
      .catch((err) => console.error("Error adding task:", err));
  }

  // Toggle completion status of a task via PATCH request and update local state
  function toggleComplete(id) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    return fetch(`http://localhost:6001/tasks/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ completed: !task.completed }),
    })
      .then((r) => r.json())
      .then((updatedTask) => {
        setTasks((prevTasks) =>
          prevTasks.map((t) => (t.id === id ? updatedTask : t))
        );
      })
      .catch((err) => console.error("Error toggling task:", err));
  }

  return (
    <TaskContext.Provider
      value={{
        tasks,
        searchQuery,
        setSearchQuery,
        addTask,
        toggleComplete,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}


