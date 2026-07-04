const express = require("express");
const router = express.Router();
const ProjectMember = require("../models/ProjectMember");
const Project = require("../models/Project");
const Task = require("../models/Task");
const Comment = require("../models/Comment");


const authMiddleware = require("../middleware/authMiddleware");

// ===============================
// GET ALL PROJECTS
// ===============================
router.get("/", authMiddleware, async (req, res) => {
  try {
    const projects = await Project.findAll({
      where: {
        userId: req.user.id,
      },
      order: [["createdAt", "DESC"]],
    });

    res.json({ projects });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// ===============================
// CREATE PROJECT
// ===============================
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, description } = req.body;
                       const project = await Project.create({
    title,
    description,
    userId: req.user.id
});

await ProjectMember.create({
    projectId: project.id,
    userId: req.user.id,
    role: "owner"
});

res.json({
    message: "Project created",
    project
});

    res.json({
      message: "Project created successfully",
      project,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// ===============================
// GET SINGLE PROJECT
// ===============================
router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const project = await Project.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id,
      },
      include: [
        {
          model: Task,
          include: [
            {
              model: Comment,
            },
          ],
        },
      ],
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    res.json({
      project,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// ===============================
// UPDATE PROJECT
// ===============================
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { title, description } = req.body;

    const project = await Project.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id,
      },
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    await project.update({
      title,
      description,
    });

    res.json({
      message: "Project updated successfully",
      project,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// ===============================
// DELETE PROJECT
// ===============================
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const project = await Project.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id,
      },
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    await ProjectMember.destroy({
      where: {
        projectId: project.id,
      },
    });

    await project.destroy();

    res.json({
      message: "Project deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;