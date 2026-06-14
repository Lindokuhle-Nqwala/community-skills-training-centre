// models/Course.js
// Defines the structure, validation rules, and business logic for a course
// models/Course.js

const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Course = sequelize.define("Course", {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    fee: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    description: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

module.exports = Course;