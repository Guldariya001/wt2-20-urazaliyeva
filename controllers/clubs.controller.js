const service = require("../services/clubs.service");

async function listClubs(req, res) {
    const clubs = await service.getAll(req.query);

    res.render("clubs/list", {
        clubs,
        query: req.query
    });
}

function showClub(req, res) {
    res.render("clubs/details", {
        club: req.item
    });
}

function showCreateForm(req, res) {
    res.render("clubs/create", {
        club: {},
        error: null,
        errors: {}
    });
}

async function createClub(req, res, next) {
    try {
        const club = await service.createClub(req.body);

        res.redirect(303, `/clubs/${club.id}?msg=created`);
    } catch (error) {
        next(error);
    }
}

function showEditForm(req, res) {
    res.render("clubs/edit", {
        club: req.item,
        error: null,
        errors: {}
    });
}

async function updateClub(req, res, next) {
    try {
        const club = await service.updateClub(
            req.params.id,
            req.body
        );

        if (!club) {
            const error = new Error("Club not found");
            error.status = 404;
            return next(error);
        }

        res.redirect(303, `/clubs/${club.id}?msg=updated`);
    } catch (error) {
        next(error);
    }
}

async function deleteClub(req, res, next) {
    const deleted = await service.deleteClub(req.params.id);

    if (!deleted) {
        const error = new Error("Club not found");
        error.status = 404;
        return next(error);
    }

    res.redirect(303, "/clubs?msg=deleted");
}

async function listClubsApi(req, res) {
    const clubs = await service.getAll(req.query);
    res.json(clubs);
}

function showClubApi(req, res) {
    res.json(req.item);
}

module.exports = {
    listClubs,
    showClub,
    showCreateForm,
    createClub,
    showEditForm,
    updateClub,
    deleteClub,
    listClubsApi,
    showClubApi
};