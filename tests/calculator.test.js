const test = require("node:test");
const assert = require("node:assert/strict");

const { calculateAttendance } = require("../lib/calculator");

function calculate(total, attended, excused = 0) {
    return calculateAttendance({
        totalSessions: total,
        attendedSessions: attended,
        excusedAbsences: excused
    });
}

test("Normal attendance", () => {
    const result = calculate(20, 16);

    assert.equal(result.attendance, 80);
    assert.equal(result.status, "Eligible");
    assert.equal(result.canMiss, 2);
});

test("Low attendance", () => {
    const result = calculate(20, 10);

    assert.equal(result.attendance, 50);
    assert.equal(result.status, "Not eligible");
});

test("Exactly 70 percent", () => {
    const result = calculate(20, 14);

    assert.equal(result.attendance, 70);
    assert.equal(result.status, "At risk");
});

test("Exactly 75 percent", () => {
    const result = calculate(20, 15);

    assert.equal(result.attendance, 75);
    assert.equal(result.status, "Eligible");
});

test("Below 70 percent", () => {
    const result = calculate(100, 69);

    assert.equal(result.status, "Not eligible");
});

test("Full attendance", () => {
    const result = calculate(20, 20);

    assert.equal(result.attendance, 100);
});

test("Excused absences", () => {
    const result = calculate(20, 12, 3);

    assert.equal(result.attendance, 75);
    assert.equal(result.status, "Eligible");
});