function validate(raw) {
    const errors = {};
    const values = {};

    const fields = [
        "totalSessions",
        "attendedSessions",
        "excusedAbsences"
    ];

    for (const field of fields) {
        if (raw[field] === undefined ||
            String(raw[field]).trim() === "") {
            errors[field] = "This field is required";
            continue;
        }

        const number = Number(raw[field]);

        if (!Number.isInteger(number) || number < 0) {
            errors[field] = "Enter a valid integer";
        } else {
            values[field] = number;
        }
    }

    if (values.totalSessions === 0) {
        errors.totalSessions = "Total must be greater than 0";
    }

    if (values.attendedSessions > values.totalSessions) {
        errors.attendedSessions = "Too many attended sessions";
    }

    if (!errors.attendedSessions &&
    values.excusedAbsences >
    values.totalSessions - values.attendedSessions) {
    errors.excusedAbsences = "Too many excused absences";
    }

    return {
        ok: Object.keys(errors).length === 0,
        values,
        errors
    };
}

module.exports = { validate };