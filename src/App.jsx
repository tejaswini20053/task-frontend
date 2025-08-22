import { useState, useEffect } from "react";
import axios from "axios";
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  const API_URL = import.meta.env.VITE_API_URL;

  // Fetch tasks
  const getTasks = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/tasks`);
      console.log("API response:", res.data); // 👀 log response

      // ✅ Check if response is an array or an object with "tasks"
      if (Array.isArray(res.data)) {
        setTasks(res.data);
      } else if (res.data && Array.isArray(res.data.tasks)) {
        setTasks(res.data.tasks);
      } else {
        setTasks([]); // fallback to empty array
      }
    } catch (err) {
      console.error("Error fetching tasks:", err.message);
      setTasks([]); // prevent crash if error
    }
  };

  // Create task
  const createTask = async () => {
    if (!title.trim()) return;
    try {
      await axios.post(`${API_URL}/api/tasks`, { title });
      setTitle('');
      getTasks();
    } catch (err) {
      console.error("Error creating task:", err.message);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/tasks/${id}`);
      getTasks();
    } catch (err) {
      console.error("Error deleting task:", err.message);
    }
  };

  useEffect(() => {
    getTasks();
  }, []);

  return (
    <div>
      <h2>Task Manager</h2>
      <input
        type="text"
        value={title}
        placeholder="Enter the task"
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={createTask}>Add</button>

      <ul>
        {Array.isArray(tasks) && tasks.length > 0 ? (
          tasks.map((task) => (
            <li key={task._id}>
              {task.title}
              <button onClick={() => deleteTask(task._id)}>Delete</button>
            </li>
          ))
        ) : (
          <p>No tasks available</p>
        )}
      </ul>
    </div>
  );
}

export default App;
