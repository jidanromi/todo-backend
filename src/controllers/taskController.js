const taskService = require("../services/taskService");

const getTasks = async (req, res, next) => {
    try {
        const tasks = await taskService.getAllTasks();

        const total = tasks.length;
        const completed = tasks.filter(t => t.IsCompleted).length;

        res.json({
            data: tasks,
            total,
            completed
        });
    } catch (err) {
        next(err);
    }
};


const addTask = async (req, res, next) => {
    try {
        const { title } = req.body;

        if (!title) {
            return res.status(400).json({ message: "Title is required" });
        }

        const task = await taskService.createTask(title);
        res.status(201).json(task);
    } catch (err) {
        next(err);
    }
};

const updateTask = async (req, res, next) => {
    try {
        const { id } = req.params;
        const updatedTask = await taskService.updateTask(id, req.body);

        if (!updatedTask) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.json(updatedTask);
    } catch (err) {
        next(err);
    }
};

const deleteTask = async (req, res, next) => {
    try {
        const { id } = req.params;
        const deleted = await taskService.deleteTask(id);

        if (!deleted) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.json({ message: "Task deleted successfully" });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    getTasks,
    addTask,
    updateTask,
    deleteTask,
};
