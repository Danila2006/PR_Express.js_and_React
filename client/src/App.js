import { useState, useEffect } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  const API = 'http://localhost:3001/tasks';

  useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(data => setTasks(data));
  }, []);

  const addTask = async () => {
    if (!input.trim()) return;

    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: input })
    });

    const newTask = await res.json();
    setTasks([...tasks, newTask]);
    setInput('');
  };

  const deleteTask = async (id) => {
    await fetch(`${API}/${id}`, {
      method: 'DELETE'
    });

    setTasks(tasks.filter(t => t.id !== id));
  };

  const editTask = async (id) => {
    const newText = prompt('Нове значення:');
    if (!newText) return;

    await fetch(`${API}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: newText })
    });

    setTasks(tasks.map(t =>
      t.id === id ? { ...t, text: newText } : t
    ));
  };

  return (
    <div className="App">
      <h1>ToDo List</h1>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Нова задача"
      />
      <button onClick={addTask}>Додати</button>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            {task.text}
            <button onClick={() => editTask(task.id)}>✏️</button>
            <button onClick={() => deleteTask(task.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;