import { useState, useEffect } from "react";
import { TodoProvider } from "./contexts";
import { TodoForm, TodoItem } from "./components";

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (todo) => {
    setTodos((prev) => [{ id: Date.now(), ...todo }, ...prev]);
  };

  const updateTodo = (id, todo) => {
    setTodos((prev) =>
      prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo))
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((prevTodo) =>
        prevTodo.id === id
          ? { ...prevTodo, completed: !prevTodo.completed }
          : prevTodo
      )
    );
  };

  // Load todos from localStorage on mount
  useEffect(() => {
    const storedTodos = localStorage.getItem("todos");
    if (storedTodos) {
      try {
        const parsedTodos = JSON.parse(storedTodos);
        if (Array.isArray(parsedTodos) && parsedTodos.length > 0) {
          setTodos(parsedTodos);
        }
      } catch (error) {
        console.error("Error parsing todos from localStorage:", error);
      }
    }
  }, []);

  // Save todos to localStorage whenever todos change (but not on initial empty state)
  useEffect(() => {
    const storedTodos = localStorage.getItem("todos");
    if (todos.length > 0 || storedTodos) {
      localStorage.setItem("todos", JSON.stringify(todos));
    }
  }, [todos]);

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  return (
    <TodoProvider
      value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete }}
    >
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-teal-900 py-4 px-4 sm:py-8">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        </div>

        <div className="relative z-10 w-full max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
              ✨ Todo Master
            </h1>
            <p className="text-gray-300 text-lg">Organize your life, one task at a time</p>
            
            {/* Stats */}
            {totalCount > 0 && (
              <div className="flex justify-center gap-6 mt-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/20">
                  <div className="text-2xl font-bold text-blue-400">{totalCount}</div>
                  <div className="text-gray-300 text-sm">Total</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/20">
                  <div className="text-2xl font-bold text-emerald-400">{completedCount}</div>
                  <div className="text-gray-300 text-sm">Done</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/20">
                  <div className="text-2xl font-bold text-amber-400">{totalCount - completedCount}</div>
                  <div className="text-gray-300 text-sm">Pending</div>
                </div>
              </div>
            )}
          </div>

          {/* Main container */}
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-4 sm:p-8">
            {/* Add todo form */}
            <div className="mb-6">
              <TodoForm />
            </div>

            {/* Todo list */}
            <div className="space-y-3">
              {todos.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📝</div>
                  <h3 className="text-xl font-semibold text-white mb-2">No todos yet</h3>
                  <p className="text-gray-300">Add your first task above to get started!</p>
                </div>
              ) : (
                todos.map((todo) => (
                  <TodoItem key={todo.id} todo={todo} />
                ))
              )}
            </div>

            {/* Progress bar */}
            {totalCount > 0 && (
              <div className="mt-8 pt-6 border-t border-white/20">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white font-medium">Progress</span>
                  <span className="text-gray-300 text-sm">
                    {Math.round((completedCount / totalCount) * 100)}% Complete
                  </span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-emerald-400 to-blue-500 h-3 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${(completedCount / totalCount) * 100}%` }}
                  ></div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="text-center mt-8 text-gray-400 text-sm">
            <p>💡 Built with React & Tailwind CSS</p>
          </div>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;