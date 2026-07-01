const Task = require("../models/Task");

// Get all tasks
const getAllTasks = async () => {
  try {
    const tasks = await Task.find();
    return tasks;
  } catch (error) {
    throw error;
  }
};

// Get one task using id
const getTaskById = async (id) => {
  try {
    const task = await Task.findById(id);

    if (!task) {
      throw new Error("Task not found");
    }

    return task;
  } catch (error) {
    throw error;
  }
};

// Create a new task
const createTask = async (data) => {
  try {
    // simple validation
    if (!data.title || data.title.trim() === "") {
      throw new Error("Task title is required");
    }

    if (data.title.length < 3) {
      throw new Error("Title should be at least 3 characters");
    }

    const task = await Task.create(data);

    return task;
  } catch (error) {
    throw error;
  }
};

// Update task
const updateTask = async (id, data) => {
  try {
    if (data.title && data.title.length < 3) {
      throw new Error("Title should be at least 3 characters");
    }

    const updatedTask = await Task.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true
    });

    if (!updatedTask) {
      throw new Error("Task not found");
    }

    return updatedTask;
  } catch (error) {
    throw error;
  }
};

// Delete task
const deleteTask = async (id) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      throw new Error("Task not found");
    }

    return deletedTask;
  } catch (error) {
    throw error;
  }
};

// Search tasks by title
const searchTasks = async (title) => {
  try {
    const tasks = await Task.find({
      title: {
        $regex: title,
        $options: "i"
      }
    });

    return tasks;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  searchTasks
};