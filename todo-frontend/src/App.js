import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import api from "./api";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Load all tasks
  const fetchTasks = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/tasks");
      setTasks(response.data);
    } catch (err) {
      console.log(err);
      setError("Failed to load tasks.");
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="container">
      <h1>Task Manager</h1>

      {error && <p className="error">{error}</p>}

      <TaskForm refreshTasks={fetchTasks} />

      {loading ? (
        <p>Loading tasks...</p>
      ) : (
        <TaskList
          tasks={tasks}
          refreshTasks={fetchTasks}
        />
      )}
    </div>
  );
}

export default App;