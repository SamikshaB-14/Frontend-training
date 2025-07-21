import React, { useState } from "react";
import { useSelector, useDispatch } from 'react-redux';
import { removeTodo, updateTodo } from "../features/todo/todoSlice";

function Todos() {
  const todos = useSelector((state) => state.todos.todos);
  const dispatch = useDispatch();

  // State to manage which todo is currently being edited
  const [editingId, setEditingId] = useState(null);
  const [editedText, setEditedText] = useState("");

  const handleUpdate = (todo) => {
    // Start editing: store the id and current text
    setEditingId(todo.id);
    setEditedText(todo.text);
  };

  const handleSave = (id) => {
    // Dispatch the update and clear editing state
    dispatch(updateTodo({ id, text: editedText }));
    setEditingId(null);
    setEditedText("");
  };

  return (
    <>
      <h2 className="text-xl font-bold mb-4">Todos</h2>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} className="mb-2">
            {editingId === todo.id ? (
              <>
                <input
                  type="text"
                  value={editedText}
                  onChange={(e) => setEditedText(e.target.value)}
                  className="border px-2 py-1 rounded"
                />
                <button
                  onClick={() => handleSave(todo.id)}
                  className="ml-2 bg-green-500 text-white px-2 py-1 rounded"
                >
                  Save
                </button>
              </>
            ) : (
              <>
                {todo.text}
                <button
                  onClick={() => dispatch(removeTodo(todo.id))}
                  className="ml-2 bg-red-500 text-white px-2 py-1 rounded"
                >
                  X
                </button>
                <button
                  onClick={() => handleUpdate(todo)}
                  className="ml-2 bg-yellow-500 text-white px-2 py-1 rounded"
                >
                  Update
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

export default Todos;
