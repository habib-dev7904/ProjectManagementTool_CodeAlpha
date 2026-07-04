const { DataTypes } = require("sequelize");

const db = require("../config/db");


const Project = db.define("Project", {

    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },

    title:{
        type:DataTypes.STRING,
        allowNull:false
    },

    description:{
        type:DataTypes.TEXT
    },

    userId:{
        type:DataTypes.INTEGER,
        allowNull:false
    }

});


module.exports = Project;