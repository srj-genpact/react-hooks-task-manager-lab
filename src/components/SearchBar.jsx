import React, { useRef, useContext } from "react";
import TaskList from "./TaskList";
import { TaskContext } from "../context/TaskContext";

function SearchBar() {
  // Pull context setter to filter tasks globally
  const { setSearchQuery } = useContext(TaskContext);
  
  // Use a ref to target the input element directly without re-rendering on every keypress
  const searchInputRef = useRef();

  function handleSearch() {
    setSearchQuery(searchInputRef.current.value);
  }

  return (
    <div>
      <input
        ref={searchInputRef}
        type="text"
        placeholder="Search tasks..."
        onChange={handleSearch}
      />
      <TaskList />
    </div>
  );
}

export default SearchBar;


