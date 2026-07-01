import { useState } from "react";
import api from "../api";

function TaskList({ tasks, refreshTasks }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Delete task
  const deleteTask = async (id) => {
    setLoading(true);
    setError("");

    try {
      await api.delete(`/tasks/${id}`);
      refreshTasks();
    } catch (err) {
      console.log(err);
      setError("Unable to delete task.");
    }

    setLoading(false);
  };

  // Mark task as completed
  const completeTask = async (id) => {
    setLoading(true);
    setError("");

    try {
      await api.put(`/tasks/${id}`, {
        status: "Completed"
      });

      refreshTasks();
    } catch (err) {
      console.log(err);
      setError("Unable to update task.");
    }

    setLoading(false);
  };

  return (
    <div>
      <h2>Task List</h2>

      {error && <p className="error">{error}</p>}

      {tasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        tasks.map((task) => (
          <div className="task-card" key={task._id}>
            <h3>{task.title}</h3>

            <p>{task.description}</p>

            <p>
              <strong>Status:</strong> {task.status}
            </p>

            <button
              onClick={() => completeTask(task._id)}
              disabled={loading || task.status === "Completed"}
            >
              {loading ? "Please wait..." : "Complete"}
            </button>

            {" "}

            <button
              onClick={() => deleteTask(task._id)}
              disabled={loading}
            >
              {loading ? "Deleting..." : "Delete"}
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default TaskList;