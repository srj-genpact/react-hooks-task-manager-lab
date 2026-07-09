import React, { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function TaskList({ query }) {
  // Access global task state and toggling action from TaskContext
  const { tasks, searchQuery, toggleComplete } = useContext(TaskContext);

  // Filter tasks based on the active query (either prop or global context search query)
  const activeQuery = query !== undefined ? query : searchQuery;
  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes((activeQuery || "").toLowerCase())
  );

  return (
    <ul>
      {filteredTasks.map((task) => (
        <li key={task.id}>
          <span
            style={{ textDecoration: task.completed ? "line-through" : "none" }}
          >
            {task.title}
          </span>
          {/* Button click invokes context-level toggleComplete to update server and state */}
          <button data-testid={task.id} onClick={() => toggleComplete(task.id)}>
            {task.completed ? "Undo" : "Complete"}
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;


