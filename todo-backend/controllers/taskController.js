const taskService = require("../services/taskService");

// Get all tasks
const getTasks = async (req, res) => {
  try {
    const tasks = await taskService.getAllTasks();
    res.status(200).json(tasks);
  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      message: "Error while fetching tasks"
    });
  }
};

// Get task by id
const getTaskById = async (req, res) => {
  try {
    const task = await taskService.getTaskById(req.params.id);

    res.status(200).json(task);
  } catch (error) {
    console.log(error.message);

    if (error.message === "Task not found") {
      return res.status(404).json({
        message: error.message
      });
    }

    res.status(500).json({
      message: "Error while getting task"
    });
  }
};

// Create task
const createTask = async (req, res) => {
  try {
    const task = await taskService.createTask(req.body);

    res.status(201).json(task);
  } catch (error) {
    console.log(error.message);

    res.status(400).json({
      message: error.message
    });
  }
};

// Update task
const updateTask = async (req, res) => {
  try {
    const updatedTask = await taskService.updateTask(
      req.params.id,
      req.body
    );

    res.status(200).json(updatedTask);
  } catch (error) {
    console.log(error.message);

    if (error.message === "Task not found") {
      return res.status(404).json({
        message: error.message
      });
    }

    res.status(400).json({
      message: error.message
    });
  }
};

// Delete task
const deleteTask = async (req, res) => {
  try {
    await taskService.deleteTask(req.params.id);

    res.status(200).json({
      message: "Task deleted successfully"
    });
  } catch (error) {
    console.log(error.message);

    if (error.message === "Task not found") {
      return res.status(404).json({
        message: error.message
      });
    }

    res.status(500).json({
      message: "Error while deleting task"
    });
  }
};

// Search tasks
const searchTasks = async (req, res) => {
  try {
    const title = req.query.title || "";

    const tasks = await taskService.searchTasks(title);

    res.status(200).json(tasks);
  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      message: "Error while searching tasks"
    });
  }
};

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  searchTasks
};