function validate(schema) {
    return function (req, res, next) {
        const errors = {};
        const values = {};
        const body = req.body || {};

        for (const [field, rules] of Object.entries(schema)) {
            let value = body[field];

            if (typeof value === "string") {
                value = value.trim();
            }

            if (value === undefined || value === null || value === "") {
                if (rules.required) {
                    errors[field] = `${field} is required`;
                }
                continue;
            }

            if (rules.type === "string") {
                if (typeof value !== "string") {
                    errors[field] = `${field} must be a string`;
                    continue;
                }
            }

            if (rules.type === "number" || rules.type === "integer") {
                if (typeof value !== "string" && typeof value !== "number") {
                    errors[field] = `${field} must be a number`;
                    continue;
                }

                value = Number(value);

                if (!Number.isFinite(value)) {
                    errors[field] = `${field} must be a number`;
                    continue;
                }

                if (rules.type === "integer" && !Number.isInteger(value)) {
                    errors[field] = `${field} must be an integer`;
                    continue;
                }
            }

            if (rules.type === "date") {
                if (typeof value !== "string" ||
                    Number.isNaN(Date.parse(value))) {
                    errors[field] = `${field} must be a valid date`;
                    continue;
                }
            }

            if (rules.type === "enum") {
                if (!rules.values.includes(value)) {
                    errors[field] = `Invalid ${field}`;
                    continue;
                }
            }

            const size = typeof value === "string"
                ? value.length
                : value;

            if (rules.min !== undefined && size < rules.min) {
                errors[field] = `${field} minimum is ${rules.min}`;
                continue;
            }

            if (rules.max !== undefined && size > rules.max) {
                errors[field] = `${field} maximum is ${rules.max}`;
                continue;
            }

            values[field] = value;
        }

        if (Object.keys(errors).length > 0) {
            const error = new Error(Object.values(errors).join("; "));

            error.status = 400;
            error.errors = errors;

            return next(error);
        }

        req.body = values;
        next();
    };
}

module.exports = validate;