import { useState } from 'react';
import PropTypes from 'prop-types';
import { FaTrash, FaCheck, FaEdit, FaSave, FaTimes } from 'react-icons/fa';
import { motion } from 'framer-motion';

const TodoItem = ({ todo, updateTodo, deleteTodo }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);

    const handleSave = () => {
        if (!editText.trim()) return;
        updateTodo(todo._id, { text: editText });
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditText(todo.text);
        setIsEditing(false);
    };

    const handleToggleComplete = () => {
        updateTodo(todo._id, { completed: !todo.completed });
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className={`p-4 mb-3 rounded-2xl shadow-lg transition-all duration-300 border border-gray-700/50 
            ${todo.completed ? 'bg-gray-800/60' : 'bg-gray-800 hover:bg-gray-750'}`}
        >
            <div className="flex items-center justify-between gap-4">
                {isEditing ? (
                    <div className="flex-1 flex items-center gap-2">
                        <input
                            type="text"
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            className="flex-1 bg-gray-700 text-white px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                            autoFocus
                            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                        />
                        <button onClick={handleSave} className="p-2 text-green-400 hover:text-green-300 hover:bg-green-400/10 rounded-lg transition-colors" title="Save">
                            <FaSave />
                        </button>
                        <button onClick={handleCancel} className="p-2 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-lg transition-colors" title="Cancel">
                            <FaTimes />
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="flex items-center gap-4 flex-1 overflow-hidden">
                            <button
                                onClick={handleToggleComplete}
                                className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300
                                    ${todo.completed
                                        ? 'bg-gradient-to-br from-green-400 to-emerald-600 border-transparent shadow-[0_0_10px_-2px_rgba(16,185,129,0.5)]'
                                        : 'border-gray-500 hover:border-purple-400'}`}
                            >
                                {todo.completed && <FaCheck className="text-white text-[10px]" />}
                            </button>
                            <span
                                className={`text-lg truncate transition-all duration-300 select-none cursor-pointer
                                    ${todo.completed ? 'text-gray-500 line-through' : 'text-gray-100'}`}
                                onClick={handleToggleComplete}
                            >
                                {todo.text}
                            </span>
                        </div>

                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            {/* Note: I'm not adding group-hover logic to the parent div yet, but I can add it or just make them always visible. 
                                Let's make them always visible or maybe visible on hover. 
                                For mobile friendliness, always visible is better or simple layout.
                                I'll keep them visible for now. */}
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setIsEditing(true)}
                                className="p-2 text-gray-400 hover:text-blue-400 hover:bg-blue-400/10 rounded-lg transition-colors"
                                title="Edit"
                            >
                                <FaEdit />
                            </button>
                            <button
                                onClick={() => deleteTodo(todo._id)}
                                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                                title="Delete"
                            >
                                <FaTrash />
                            </button>
                        </div>
                    </>
                )}
            </div>
        </motion.div>
    );
};

TodoItem.propTypes = {
    todo: PropTypes.shape({
        _id: PropTypes.string.isRequired,
        text: PropTypes.string.isRequired,
        completed: PropTypes.bool
    }).isRequired,
    updateTodo: PropTypes.func.isRequired,
    deleteTodo: PropTypes.func.isRequired
};

export default TodoItem;
