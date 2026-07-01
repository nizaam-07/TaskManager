import { useState } from "react";
import api from "../api";

function TaskForm({ refreshTasks }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setError("");

    // simple validation
    if (title.trim() === "") {
      setError("Task title is required.");
      return;
    }

    if (title.length < 3) {
      setError("Title should be at least 3 characters.");
      return;
    }

    setLoading(true);

    try {
      await api.post("/tasks", {
        title,
        description,
      });

      // clear input fields
      setTitle("");
      setDescription("");

      refreshTasks();
    } catch (err) {
      console.log(err);
      setError("Unable to add task.");
    }

    setLoading(false);
  };

  return (
    <div className="task-form">
      <h2>Add Task</h2>

      {error && <p className="error">{error}</p>}

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />
      <br />

      <textarea
        placeholder="Task Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Adding..." : "Add Task"}
      </button>
    </div>
  );
}

export default TaskForm;