const router = require("express").Router();

const Task = require("../models/Task");
const Project = require("../models/Project");
const User = require("../models/User");

const auth = require("../middleware/authMiddleware");
const { getIO } = require("../socket");

// =====================================
// GET TASKS FOR A PROJECT
// =====================================
router.get("/:projectId", auth, async (req, res) => {
  try {
    const { projectId } = req.params;

    const project = await Project.findOne({
      where: {
        id: projectId,
        userId: req.user.id,
      },
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    const tasks = await Task.findAll({
      where: {
        projectId,
      },
      include: [
        {
          model: User,
          attributes: ["id", "name", "email"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    res.json({
      tasks,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// =====================================
// CREATE TASK
// =====================================
router.post("/", auth, async (req, res) => {
  try {
    const {
      title,
      description,
      projectId,
      userId,
    } = req.body;

    const project = await Project.findOne({
      where: {
        id: projectId,
        userId: req.user.id,
      },
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    const task = await Task.create({
      title,
      description,
      projectId,
      userId: userId || req.user.id,
      status: "todo",
    });

    const newTask = await Task.findByPk(task.id, {
      include: [
        {
          model: User,
          attributes: ["id", "name", "email"],
        },
      ],
    });

    getIO().emit("taskCreated", newTask);

    res.json({
      message: "Task created successfully",
      task: newTask,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// =====================================
// UPDATE TASK
// =====================================
router.put("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    const project = await Project.findOne({
      where: {
        id: task.projectId,
        userId: req.user.id,
      },
    });

    if (!project) {
      return res.status(403).json({
        message: "Not allowed",
      });
    }

    await task.update(req.body);

    const updatedTask = await Task.findByPk(task.id, {
      include: [
        {
          model: User,
          attributes: ["id", "name", "email"],
        },
      ],
    });

    getIO().emit("taskUpdated", updatedTask);

    res.json({
      message: "Task updated successfully",
      task: updatedTask,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// =====================================
// DELETE TASK
// =====================================
router.delete("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    const project = await Project.findOne({
      where: {
        id: task.projectId,
        userId: req.user.id,
      },
    });

    if (!project) {
      return res.status(403).json({
        message: "Not allowed",
      });
    }

    const projectId = task.projectId;
    const taskId = task.id;

    await task.destroy();

    getIO().emit("taskDeleted", {
      id: taskId,
      projectId,
    });

    res.json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;