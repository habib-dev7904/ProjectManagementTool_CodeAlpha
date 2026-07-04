const sequilize = require('sequelize')
const db = new sequilize(
      "project_tool",
      "root",
      "habib7904",
      {
        host: "localhost",
        dialect: "mysql"
      }

)
module.exports = db