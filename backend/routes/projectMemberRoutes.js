const express = require("express");
const router = express.Router();

const Project = require("../models/Project");
const ProjectMember = require("../models/ProjectMember");
const User = require("../models/User");

const auth = require("../middleware/authMiddleware");

// =====================================
// GET PROJECT MEMBERS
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

    // Get all added members
    let members = await ProjectMember.findAll({
      where: {
        projectId,
      },
      include: [
        {
          model: User,
          attributes: ["id", "name", "email"],
        },
      ],
      order: [["createdAt", "ASC"]],
    });

    // Add owner if not already in members table
    const ownerExists = members.find(
      (m) => m.userId === project.userId
    );

    if (!ownerExists) {
      const owner = await User.findByPk(project.userId, {
        attributes: ["id", "name", "email"],
      });

      if (owner) {
        members.unshift({
          id: "owner",
          projectId: project.id,
          userId: owner.id,
          role: "owner",
          User: owner,
        });
      }
    }

    res.json({
      members,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// =====================================
// ADD MEMBER
// =====================================
router.post("/", auth, async (req, res) => {
  try {
    const { projectId, userId, role } = req.body;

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

    const user = await User.findByPk(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const exists = await ProjectMember.findOne({
      where: {
        projectId,
        userId,
      },
    });

    if (exists) {
      return res.status(400).json({
        message: "User already added",
      });
    }

    const member = await ProjectMember.create({
      projectId,
      userId,
      role: role || "member",
    });

    const result = await ProjectMember.findByPk(member.id, {
      include: [
        {
          model: User,
          attributes: ["id", "name", "email"],
        },
      ],
    });

    res.json({
      message: "Member added successfully",
      member: result,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// =====================================
// REMOVE MEMBER
// =====================================
router.delete("/:id", auth, async (req, res) => {
  try {
    const member = await ProjectMember.findByPk(req.params.id);

    if (!member) {
      return res.status(404).json({
        message: "Member not found",
      });
    }

    const project = await Project.findOne({
      where: {
        id: member.projectId,
        userId: req.user.id,
      },
    });

    if (!project) {
      return res.status(403).json({
        message: "Not allowed",
      });
    }

    await member.destroy();

    res.json({
      message: "Member removed successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;