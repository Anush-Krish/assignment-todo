import { useState, useEffect } from 'react';
import './App.css';
import logo from './logo.svg';


const API_URL = 'http://localhost:8000/todos/';

export function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAddTodo = async (e) => {
    if (!newTodo.trim()) return;
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ todo: newTodo }),
      });

    } catch (error) {
      console.error('Error in creating', error);
    }
  };

  const fetchTodos = async () => {
    try {
      const response = await fetch(API_URL);
      if (response.ok) {
        const data = await response.json();
        setTodos(data);
      } else {
        console.error('Failed to get');
      }
    } catch (error) {
      console.error('Error in fetching:', error);
    }
  };


  return (
    <div className="App">
      <div>
        <h1>List of TODOs</h1>
        <ul style={{ padding: 0, listStyleType: 'none' }}>
          {todos.map((item) => (
            <li key={item._id} style={{ marginBottom: '5px' }}>
              {item.todo}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h1>Create a ToDo</h1>
        <form onSubmit={handleAddTodo}>
          <div>
            <label htmlFor="todo">ToDo: </label>
            <input
              type="text"
              id="todo"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
            />
          </div>
          <div style={{ "marginTop": "5px" }}>
            <button type="submit">Add ToDo!</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
