const { calculateAttendance } = require("../lib/calculator");
const { validate } = require("../lib/validate");

const {
    readHistory,
    addHistory,
    clearHistory
} = require("../lib/storage");

async function calculate(input) {
    const checked = validate(input);

    if (!checked.ok) {
        return checked;
    }

    const result = calculateAttendance(checked.values);

    await addHistory(checked.values, result);

    return {
        ok: true,
        values: checked.values,
        result
    };
}

async function getHistory(limit = 10) {
    const history = await readHistory();

    return history.slice(0, limit);
}

async function deleteHistory() {
    await clearHistory();
}

module.exports = {
    calculate,
    getHistory,
    deleteHistory
};