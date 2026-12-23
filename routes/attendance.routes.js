const express = require("express");
const controller = require("../controllers/attendance.controller");

const router = express.Router();

router.get("/", controller.showForm);

router.post("/calculate", controller.calculate);

router.get("/history", controller.showHistory);

router.post("/history/clear", controller.deleteHistory);

module.exports = router;