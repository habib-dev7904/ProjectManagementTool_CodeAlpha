const { DataTypes } = require("sequelize");
const db = require("../config/db");

const ProjectMember = db.define("ProjectMember", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },

  projectId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  role: {
    type: DataTypes.ENUM("owner", "member"),
    allowNull: false,
    defaultValue: "member",
  },
});

module.exports = ProjectMember;