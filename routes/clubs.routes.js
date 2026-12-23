const express = require("express");
const validateClub = require("../middlewares/validateClub");
const loadItem = require("../middlewares/load-item");
const controller = require("../controllers/clubs.controller");

const router = express.Router();

router.get("/", controller.listClubs);

router.get("/new", controller.showCreateForm);

router.post("/", validateClub, controller.createClub);

router.get("/:id", loadItem, controller.showClub);

router.get("/:id/edit", loadItem, controller.showEditForm);

router.post("/:id", loadItem, validateClub, controller.updateClub);

router.post("/:id/delete", loadItem, controller.deleteClub);

module.exports = router;