const express = require("express");
const Task = require("../models/task");

const router = express.Router();

// Add task
router.post("/add", async function(req, res) {
    try {
        const newTask = new Task({
            taskName: req.body.taskName,
            status: req.body.status,
            date: req.body.date
        });

        const savedTask = await newTask.save();

        res.status(201).json(savedTask);
    } catch (error) {
        res.status(500).json({ message: "Error adding task" });
    }
});

// Get all tasks
router.get("/", async function(req, res) {
    try {
        const tasks = await Task.find();

        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: "Error getting tasks" });
    }
});

// Delete task
router.delete("/delete/:id", async function(req, res) {
    try {
        await Task.findByIdAndDelete(req.params.id);

        res.status(200).json({ message: "Task deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting task" });
    }
});

module.exports = router;
