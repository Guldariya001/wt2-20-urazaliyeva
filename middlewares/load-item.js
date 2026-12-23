const service = require("../services/clubs.service");

async function loadItem(req, res, next) {
    const club = await service.getById(req.params.id);

    if (!club) {
        const error = new Error("Club not found");
        error.status = 404;

        return next(error);
    }

    req.item = club;
    res.locals.item = club;

    next();
}

module.exports = loadItem;