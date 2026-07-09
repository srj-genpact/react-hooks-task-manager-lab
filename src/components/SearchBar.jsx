import React, { useRef, useContext } from "react";
import TaskList from "./TaskList";
import { TaskContext } from "../context/TaskContext";

function SearchBar() {
  const { setSearchQuery } = useContext(TaskContext);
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

