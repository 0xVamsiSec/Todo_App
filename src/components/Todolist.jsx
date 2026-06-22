import React, { useState } from "react";

const Todolist = () => {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!task.trim()) return;
    setTodos([...todos, task]);
    setTask("");
  }

  function deleteTodo(indexToDelete){
    setTodos(
        todos.filter((_, index) => index !== indexToDelete)
    );
  }
  return (
    <div>
        <h1>Todo App</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name"> Name: </label>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter Todo"
          id="name"
        />
        <button type="submit">Submit</button>
      </form>
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>{todo}
          <button className="Delbtns" onClick={() => deleteTodo(index)}>
            X
          </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todolist;
