import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
});

export const getTodos = () => api.get('/todos');
export const createTodo = (text) => api.post('/todos', { text });
export const updateTodo = (id, updates) => api.put(`/todos/${id}`, updates);
export const deleteTodo = (id) => api.delete(`/todos/${id}`);

export default api;
