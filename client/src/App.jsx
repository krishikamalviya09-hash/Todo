import { useState, useEffect } from 'react';
import { getTodos, createTodo, updateTodo, deleteTodo } from './api';
import TodoItem from './components/TodoItem';
import { FaPlus, FaCheckDouble } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await getTodos();
      setTodos(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    try {
      const res = await createTodo(input);
      setTodos([res.data, ...todos]);
      setInput('');
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async (id, updates) => {
    try {
      const res = await updateTodo(id, updates);
      setTodos(todos.map(todo =>
        todo._id === id ? res.data : todo
      ));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      setTodos(todos.filter(todo => todo._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const completedCount = todos.filter(t => t.completed).length;
  const totalCount = todos.length;

  return (
    <div className="min-h-screen bg-[#0f172a] text-white py-12 px-4 selection:bg-purple-500/30">
      {/* Background Gradients */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto"
      >
        <header className="mb-10 text-center">
          <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent inline-block tracking-tight drop-shadow-sm">
            Task Master
          </h1>
          <p className="text-gray-400 text-lg">Manage your tasks with elegance and efficiency.</p>
        </header>

        <form onSubmit={handleAdd} className="mb-10 relative group z-10">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative flex items-center bg-gray-800/80 backdrop-blur-xl rounded-2xl border border-gray-700/50 shadow-2xl overflow-hidden">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="What needs to be done?"
              className="w-full bg-transparent text-white py-4 px-6 text-lg outline-none placeholder:text-gray-500"
            />
            <button
              type="submit"
              className="mr-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white p-3 rounded-xl transition-all shadow-lg hover:shadow-purple-500/25 active:scale-95"
            >
              <FaPlus className="text-lg" />
            </button>
          </div>
        </form>

        <div className="flex justify-between items-center mb-6 px-2">
          <h2 className="text-xl font-semibold text-gray-200 flex items-center gap-2">
            <FaCheckDouble className="text-purple-400" />
            Your Tasks
          </h2>
          <div className="text-sm bg-gray-800/80 px-3 py-1 rounded-full border border-gray-700 text-gray-400">
            {completedCount} / {totalCount} Completed
          </div>
        </div>

        <div className="space-y-4">
          {loading ? (
            <div className="py-20 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500 mx-auto mb-4"></div>
              <p className="text-gray-400">Loading your tasks...</p>
            </div>
          ) : todos.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 bg-gray-800/40 rounded-3xl border-2 border-dashed border-gray-700/50"
            >
              <p className="text-xl text-gray-400 font-medium mb-2">No tasks found</p>
              <p className="text-gray-500">Kickstart your day by adding a new task above!</p>
            </motion.div>
          ) : (
            <div className="grid gap-4">
              <AnimatePresence mode='popLayout'>
                {todos.map(todo => (
                  <TodoItem
                    key={todo._id}
                    todo={todo}
                    updateTodo={handleUpdate}
                    deleteTodo={handleDelete}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        <footer className="mt-16 text-center text-gray-600 text-sm">
          <p>&copy; {new Date().getFullYear()} Todo App. Enhanced for productivity.</p>
        </footer>
      </motion.div>
    </div>
  );
}

export default App;
