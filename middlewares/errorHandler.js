function isApi(req) {
    return req.path === "/api" ||
        req.path.startsWith("/api/");
}


function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    const allowedStatuses = [400, 404, 409];

    const status = allowedStatuses.includes(err.status)
        ? err.status
        : 500;

    const errorNames = {
        400: "BadRequest",
        404: "NotFound",
        409: "Conflict",
        500: "InternalServerError"
    };

    const message = status === 500
        ? "Internal server error"
        : err.message;

    if (status === 500) {
        console.error(err.stack);
    }

    // JSON response for API requests
    if (isApi(req)) {
        const response = {
            error: errorNames[status],
            message
        };

        if (err.errors) {
            response.errors = err.errors;
        }

        return res.status(status).json(response);
    }

    // Return club form when validation fails
    if (
        (status === 400 || status === 409) &&
        req.method === "POST"
    ) {
        if (req.path === "/clubs") {
            return res.status(status).render("clubs/create", {
                club: req.body || {},
                error: message,
                errors: err.errors || {}
            });
        }

        const match = req.path.match(/^\/clubs\/([^/]+)$/);

        if (match) {
            return res.status(status).render("clubs/edit", {
                club: {
                    ...req.body,
                    id: match[1]
                },
                error: message,
                errors: err.errors || {}
            });
        }
    }

    // HTML error page
    res.status(status).render("error", {
        status,
        message
    });
}
module.exports = errorHandler;