const { DataTypes } = require("sequelize");

const db = require("../config/db");


const Comment = db.define("Comment", {


    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },


    text:{
        type:DataTypes.TEXT,
        allowNull:false
    },


    taskId:{
        type:DataTypes.INTEGER,
        allowNull:false
    },


    userId:{
        type:DataTypes.INTEGER,
        allowNull:false
    }


});


module.exports = Comment;