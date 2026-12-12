const Task = require("../models/taskModel");

// GET ALL TASKS
const getTasks = async (req, res, next) => {
    try {
        const { priority, status, search, sort } = req.query;

        const filter = {};

        if (priority) {
            filter.priority = { $regex: priority, $options: "i" };
        }

        if (status) {
            filter.status = { $regex: status, $options: "i" };
        }

        if (search) {
            filter.title = { $regex: search, $options: "i" };
        }

        let query = Task.find(filter);

        if (sort === "asc") {
            query = query.sort({ dueDate: 1 });
        } else if (sort === "desc") {
            query = query.sort({ dueDate: -1 });
      }

        const tasklist = await query;

        res.status(200).json({
            success: true,
            count: tasklist.length,
            data: tasklist
        });

    } catch (error) {
        next(error);
    }
};


// GET TASK BY ID
const getTaskById = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            const error = new Error("Task not found");
            error.statusCode = 404;
            return next(error);
        }

        res.status(200).json({
            success: true,
            data: task
        });

    } catch (error) {
        error.statusCode = 400;
        next(error);
    }
};


// CREATE TASK
const createTask = async (req, res, next) => {
    try {
        const tasks = await Task.insertMany(req.body);

        res.status(201).json({
            success: true,
            message: "Tasks created successfully",
            count: tasks.length,
            data: tasks
        });

    } catch (error) {
        error.statusCode = 400;
        next(error);
    }
};


// UPDATE TASK
const updateTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            const error = new Error("Task not found");
            error.statusCode = 404;
            return next(error);
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });

    } catch (error) {
        error.statusCode = 400;
        next(error);
    }
};


// DELETE TASK
const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            const error = new Error("Task not found");
            error.statusCode = 404;
            return next(error);
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully",
            data: task
        });

    } catch (error) {
        error.statusCode = 400;
        next(error);
    }
};


// TASK SUMMARY
const viewTaskSummary = async (req, res, next) => {
    try {
        const result = await Task.aggregate([
            {
                $group: {
                    _id: "$status",
                    count: { $sum: 1 }
                }
            }
        ]);

        const counts = {
            pending: 0,
            inProgress: 0,
            completed: 0,
            total: 0
        };

        result.forEach(item => {
            if (item._id === "Pending") {
                counts.pending = item.count;
            }

            if (item._id === "InProgress") {
                counts.inProgress = item.count;
            }

            if (item._id === "Completed") {
                counts.completed = item.count;
            }
        });

        counts.total =
            counts.pending +
            counts.inProgress +
            counts.completed;

        res.status(200).json({
            success: true,
            data: counts
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
    viewTaskSummary
};
