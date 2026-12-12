const express = require("express");

const {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
} = require("../controllers/taskController");

const router = express.Router();

// GET - Get all tasks
router.get("/", getTasks);

// GET - Get one task by ID
router.get("/:id", getTaskById);

// POST - Create a new task
router.post("/", createTask);

// PATCH - Update a task
router.patch("/:id", updateTask);

// DELETE - Delete a task
router.delete("/:id", deleteTask);

module.exports = router;
