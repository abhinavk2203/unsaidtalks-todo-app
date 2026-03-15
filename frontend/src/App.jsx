import { useState, useEffect } from 'react';
import axios from 'axios';
import TodoList from './components/TodoList';
import AddTodo from './components/AddTodo';

// Base URL for API
// Note: In production, we'll use an env variable for this.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api/todos';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await axios.get(API_URL);
      setTodos(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching todos:', error);
      setLoading(false);
    }
  };

  const addTodo = async (title) => {
    try {
      const response = await axios.post(API_URL, { title });
      setTodos([response.data, ...todos]);
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  };

  const toggleComplete = async (id, currentStatus) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, { completed: !currentStatus });
      setTodos(todos.map(todo => 
        todo._id === id ? { ...todo, completed: !currentStatus } : todo
      ));
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTodos(todos.filter(todo => todo._id !== id));
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">Taskify</h1>
        <p className="app-subtitle">Stay organized, focused, and productive.</p>
      </header>
      
      <AddTodo onAdd={addTodo} />
      
      {loading ? (
        <div className="loading">Loading tasks...</div>
      ) : (
        <TodoList 
          todos={todos} 
          onToggle={toggleComplete} 
          onDelete={deleteTodo} 
        />
      )}
    </div>
  );
}

export default App;
