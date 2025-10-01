import React, { useState } from "react";
import { useTodo } from "../contexts";

function TodoItem({ todo }) {
  const [isTodoEditable, setIsTodoEditable] = useState(false);
  const [todoMsg, setTodoMsg] = useState(todo.todo);
  const { updateTodo, deleteTodo, toggleComplete } = useTodo();

  const editTodo = () => {
    if (!todoMsg.trim()) {
      setTodoMsg(todo.todo); // Revert to original if empty
      setIsTodoEditable(false);
      return;
    }
    updateTodo(todo.id, { ...todo, todo: todoMsg.trim() });
    setIsTodoEditable(false);
  };

  return (
    <div className={`group backdrop-blur-sm border rounded-xl p-4 transition-all duration-300 hover:scale-[1.02] ${
      todo.completed 
        ? "bg-emerald-500/20 border-emerald-400/30 shadow-emerald-500/20" 
        : "bg-white/10 border-white/20 hover:bg-white/20"
    } shadow-lg`}>
      <div className="flex items-center gap-4">
        {/* Checkbox */}
        <div className="relative">
          <input
            type="checkbox"
            className="sr-only"
            checked={todo.completed}
            onChange={() => toggleComplete(todo.id)}
          />
          <div 
            className={`w-6 h-6 rounded-full border-2 cursor-pointer transition-all duration-200 flex items-center justify-center ${
              todo.completed 
                ? "bg-emerald-500 border-emerald-500" 
                : "border-white/40 hover:border-blue-400"
            }`}
            onClick={() => toggleComplete(todo.id)}
          >
            {todo.completed && (
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
        </div>

        {/* Todo text */}
        <div className="flex-1">
          {isTodoEditable ? (
            <input
              type="text"
              className="w-full bg-white/20 border border-white/30 rounded-lg px-3 py-2 text-white outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
              value={todoMsg}
              onChange={(e) => setTodoMsg(e.target.value)}
              onBlur={editTodo}
              onKeyDown={(e) => {
                if (e.key === 'Enter') editTodo();
                if (e.key === 'Escape') {
                  setTodoMsg(todo.todo);
                  setIsTodoEditable(false);
                }
              }}
              autoFocus
            />
          ) : (
            <p className={`text-lg transition-all duration-200 ${
              todo.completed 
                ? "text-emerald-200 line-through opacity-75" 
                : "text-white"
            }`}>
              {todo.todo}
            </p>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {/* Edit button */}
          <button
            className={`p-2 rounded-lg transition-all duration-200 ${
              todo.completed 
                ? "opacity-50 cursor-not-allowed" 
                : "bg-blue-500/20 hover:bg-blue-500/40 text-blue-300 hover:text-blue-200"
            }`}
            onClick={() => {
              if (todo.completed) return;
              if (isTodoEditable) {
                editTodo();
              } else {
                setIsTodoEditable(true);
              }
            }}
            disabled={todo.completed}
            title={isTodoEditable ? "Save" : "Edit"}
          >
            {isTodoEditable ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            )}
          </button>

          {/* Delete button */}
          <button
            className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/40 text-red-300 hover:text-red-200 transition-all duration-200 hover:scale-110"
            onClick={() => deleteTodo(todo.id)}
            title="Delete"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoItem;