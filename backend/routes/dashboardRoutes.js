const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const Project = require("../models/Project");
const Task = require("../models/Task");

router.get("/", auth, async (req, res) => {
  try {
    const projects = await Project.findAll({
      where: {
        userId: req.user.id,
      },
    });

    const projectIds = projects.map((project) => project.id);

    const tasks = await Task.findAll({
      where: {
        projectId: projectIds,
      },
    });

    const totalProjects = projects.length;

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
      (task) => task.status === "completed"
    ).length;

    const pendingTasks = tasks.filter(
      (task) => task.status !== "completed"
    ).length;

    res.json({
      totalProjects,
      totalTasks,
      completedTasks,
      pendingTasks,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;