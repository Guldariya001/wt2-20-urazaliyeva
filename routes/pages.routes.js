const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.render("home");
});

router.get("/about", (req, res) => {
    res.render("about");
});

router.get("/test-express", (req, res) => {
    res.render("test", {
        message: "EJS is working!"
    });
});

module.exports = router;