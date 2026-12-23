const express = require("express");
const path = require("path");

const logger = require("./middlewares/logger");

const notFound = require("./middlewares/not-found");
const errorHandler = require("./middlewares/errorHandler");

const pagesRoutes = require("./routes/pages.routes");
const clubsRoutes = require("./routes/clubs.routes");
const apiRoutes = require("./routes/api.routes");
const attendanceRoutes = require("./routes/attendance.routes");

const app = express();

// EJS configuration
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Static files and request parsers
app.use(express.static(path.join(__dirname, "public"), {
    index: false
}));

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Logger middleware
app.use(logger);

// Application routes
app.use("/", pagesRoutes);
app.use("/clubs", clubsRoutes);
app.use("/api", apiRoutes);
app.use("/attendance", attendanceRoutes);
app.use("/calculator", attendanceRoutes);

// Error middleware
app.use(notFound);
app.use(errorHandler);

module.exports = app;