const express = require("express");

const clubsController = require("../controllers/clubs.controller");
const attendanceController = require("../controllers/attendance.controller");
const loadItem = require("../middlewares/load-item");

const router = express.Router();

// Student Clubs API
router.get("/clubs", clubsController.listClubsApi);

router.get("/clubs/:id", loadItem, clubsController.showClubApi);

// Attendance Calculator API
router.get("/calculate", attendanceController.calculateApi);

// Attendance History API
router.get("/history", attendanceController.historyApi);

router.delete("/history", attendanceController.deleteHistoryApi);

module.exports = router;