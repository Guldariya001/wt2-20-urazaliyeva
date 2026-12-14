function calculateAttendance(input) {
    const total = input.totalSessions;
    const attended = input.attendedSessions;
    const excused = input.excusedAbsences;

    const counted = attended + excused;
    const attendance = counted / total * 100;

    let status;

    if (attendance < 70) {
        status = "Not eligible";
    } else if (attendance < 75) {
        status = "At risk";
    } else {
        status = "Eligible";
    }

    const canMiss = Math.max(
        0,
        Math.floor((counted * 10 - total * 7) / 7)
    );

    return {
        attendance,
        status,
        canMiss
    };
}

module.exports = { calculateAttendance };