import React, { useState } from "react";
import { useTodo } from "../contexts";

function TodoForm() {
  const [todo, setTodo] = useState("");
  const { addTodo } = useTodo();

  const add = (e) => {
    e.preventDefault();

    if (!todo.trim()) return;

    addTodo({ todo: todo.trim(), completed: false });
    setTodo("");
  };

  return (
    <form onSubmit={add} className="flex flex-col sm:flex-row gap-3 sm:gap-0">
      <div className="relative flex-1">
        <input
          type="text"
          placeholder="What needs to be done?"
          className="w-full bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl sm:rounded-r-none px-4 py-4 text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200 text-lg"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
        />
        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
          <svg className="w-5 h-5 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </div>
      </div>
      
      <button
        type="submit"
        className="bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white font-semibold py-4 px-8 rounded-xl sm:rounded-l-none transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
        <span className="hidden sm:inline">Add Task</span>
        <span className="sm:hidden">Add</span>
      </button>
    </form>
  );
}

export default TodoForm;