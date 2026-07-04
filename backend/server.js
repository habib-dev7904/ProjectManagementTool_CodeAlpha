const express = require("express");
const cors = require("cors");
const http = require("http");

const db = require("./config/db");
const { initSocket } = require("./socket");

// ==============================
// Create Express App
// ==============================
const app = express();

// ==============================
// Middleware
// ==============================
app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true,
    })
);

app.use(express.json());

// ==============================
// Create HTTP Server
// ==============================
const server = http.createServer(app);

// ==============================
// Initialize Socket.IO
// ==============================
initSocket(server);

// ==============================
// Models
// ==============================
const User = require("./models/User");
const Project = require("./models/Project");
const Task = require("./models/Task");
const Comment = require("./models/Comment");
const ProjectMember = require("./models/ProjectMember");

// ==============================
// Database Relationships
// ==============================

// User -> Project
User.hasMany(Project, {
    foreignKey: "userId",
    onDelete: "CASCADE",
});
Project.belongsTo(User, {
    foreignKey: "userId",
});

// Project -> Task
Project.hasMany(Task, {
    foreignKey: "projectId",
    onDelete: "CASCADE",
});
Task.belongsTo(Project, {
    foreignKey: "projectId",
});

// User -> Task
User.hasMany(Task, {
    foreignKey: "userId",
});
Task.belongsTo(User, {
    foreignKey: "userId",
});

// Task -> Comment
Task.hasMany(Comment, {
    foreignKey: "taskId",
    onDelete: "CASCADE",
});
Comment.belongsTo(Task, {
    foreignKey: "taskId",
});

// User -> Comment
User.hasMany(Comment, {
    foreignKey: "userId",
});
Comment.belongsTo(User, {
    foreignKey: "userId",
});

// Project -> Members
Project.hasMany(ProjectMember, {
    foreignKey: "projectId",
    onDelete: "CASCADE",
});
ProjectMember.belongsTo(Project, {
    foreignKey: "projectId",
});

// User -> Members
User.hasMany(ProjectMember, {
    foreignKey: "userId",
});
ProjectMember.belongsTo(User, {
    foreignKey: "userId",
});

// ==============================
// API Routes
// ==============================
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/projects", require("./routes/projectRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));
app.use("/api/comments", require("./routes/commentRoutes"));
const router = require("express").Router();



app.use("/api/dashboard", require("./routes/dashboardRoutes"));
const auth = require("./middleware/authMiddleware");


app.use("/api/project-members", require("./routes/projectMemberRoutes"));

// ==============================
// Health Check
// ==============================
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Project Management Tool API is running 🚀",
    });
});

// ==============================
// Start Server
// ==============================
const PORT = process.env.PORT || 5001;

async function startServer() {
    try {
        await db.authenticate();
        console.log("✅ Database connected");

        await db.sync();
        console.log("✅ Database synchronized");

        server.listen(PORT, () => {
            console.log(`🚀 Server running at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("❌ Failed to start server");
        console.error(error);
    }
}

startServer();