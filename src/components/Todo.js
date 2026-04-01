import React, { useReducer, useState } from "react";

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [...state, { text: action.payload, id: Date.now() }];
    case "DELETE":
      return state.filter(todo => todo.id !== action.payload);
    default:
      return state;
  }
};

const Todo = () => {
  const [state, dispatch] = useReducer(reducer, []);
  const [input, setInput] = useState("");

  return (
    <div>
      <h2>Todo List</h2>
      <input value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={() => {
        dispatch({ type: "ADD", payload: input });
        setInput("");
      }}>
        Add
      </button>

      <ul>
        {state.map(todo => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => dispatch({ type: "DELETE", payload: todo.id })}>
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;