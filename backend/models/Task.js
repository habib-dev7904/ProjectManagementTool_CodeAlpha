const { DataTypes } = require("sequelize");
const db = require("../config/db");

const Task = db.define("Task", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },

  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },

  status: {
    type: DataTypes.ENUM(
      "todo",
      "in-progress",
      "review",
      "completed"
    ),
    allowNull: false,
    defaultValue: "todo",
  },

  projectId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  userId: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
});

module.exports = Task;