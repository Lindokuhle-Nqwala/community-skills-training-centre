// routes/homeRoutes.js

const express = require("express");
const router = express.Router();
const homeController = require("../controllers/homeController");
const logExecutionTime = require("../middleware/logExecutionTime");

router.get("/", logExecutionTime, homeController.index);
router.get("/api-test", (req, res) => res.render("apiTest", { title: "API Test Console" }));

module.exports = router;