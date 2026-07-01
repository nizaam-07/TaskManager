const express = require("express");

const router = express.Router();

const {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  searchTasks,
} = require("../controllers/taskController");

// Get all tasks
router.get("/", getTasks);

// Search task by title
router.get("/search", searchTasks);

// Get single task
router.get("/:id", getTaskById);

// Add new task
router.post("/", createTask);

// Update task
router.put("/:id", updateTask);

// Delete task
router.delete("/:id", deleteTask);

module.exports = router;