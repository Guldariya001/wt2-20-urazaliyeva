const service = require("../services/attendance.service");

function showForm(req, res) {
    res.render("attendance/form", {
        values: {},
        errors: {},
        result: null
    });
}

async function calculate(req, res) {
    const checked = await service.calculate(req.body || {});

    if (!checked.ok) {
        return res.status(400).render("attendance/form", {
            values: req.body || {},
            errors: checked.errors,
            result: null
        });
    }

    res.render("attendance/form", {
        values: checked.values,
        errors: {},
        result: checked.result
    });
}

async function showHistory(req, res) {
    const history = await service.getHistory(10);

    res.render("attendance/history", {
        history
    });
}

async function deleteHistory(req, res) {
    await service.deleteHistory();

    res.redirect(303, "/attendance/history");
}

async function calculateApi(req, res) {
    const checked = await service.calculate(req.query);

    if (!checked.ok) {
        return res.status(400).json({
            error: "BadRequest",
            message: "Invalid calculator input",
            errors: checked.errors
        });
    }

    res.json(checked.result);
}

async function historyApi(req, res) {
    const limit = Number(req.query.limit ?? 10);

    if (!Number.isInteger(limit) || limit < 1) {
        return res.status(400).json({
            error: "BadRequest",
            message: "Invalid limit"
        });
    }

    const history = await service.getHistory(limit);

    res.json(history);
}

async function deleteHistoryApi(req, res) {
    await service.deleteHistory();

    res.json({
        message: "History cleared"
    });
}

module.exports = {
    showForm,
    calculate,
    showHistory,
    deleteHistory,
    calculateApi,
    historyApi,
    deleteHistoryApi
};