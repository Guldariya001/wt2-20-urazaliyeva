const validate = require("./validate");

const clubSchema = {
    name: {
        type: "string",
        required: true,
        min: 1
    },

    category: {
        type: "enum",
        required: true,
        values: [
            "Technology",
            "Education",
            "Sport",
            "Art",
            "Social"
        ]
    },

    description: {
        type: "string",
        required: true,
        min: 1
    },

    meetingDay: {
        type: "enum",
        required: true,
        values: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday"
        ]
    },

    room: {
        type: "string",
        required: true,
        min: 1
    },

    maxMembers: {
        type: "integer",
        required: true,
        min: 1,
        max: 100
    }
};

module.exports = validate(clubSchema);