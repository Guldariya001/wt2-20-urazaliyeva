const repository = require("../models/clubs.repository");
const { randomUUID } = require("node:crypto");

let queue = Promise.resolve();

function runWrite(task) {
    const result = queue.then(task);
    queue = result.catch(() => {});
    return result;
}

function badQuery(message) {
    const error = new Error(message);
    error.status = 400;
    return error;
}

async function getAll(query = {}) {
    let clubs = await repository.getAll();

    const search = query.q ?? query.search ?? "";
    const category = query.category ?? "";
    const sort = query.sort ?? "";
    const order = query.order ?? "asc";

    const categories = [
        "Technology",
        "Education",
        "Sport",
        "Art",
        "Social"
    ];

    const allowedSorts = ["", "name", "members"];

    if (typeof search !== "string") {
        throw badQuery("Invalid search query");
    }

    if (category !== "" && !categories.includes(category)) {
        throw badQuery("Invalid category");
    }

    if (!allowedSorts.includes(sort)) {
        throw badQuery("Invalid sort field");
    }

    if (!["asc", "desc"].includes(order)) {
        throw badQuery("Invalid sort order");
    }

    // Search
    if (search.trim()) {
        const text = search.trim().toLowerCase();

        clubs = clubs.filter(club =>
            club.name.toLowerCase().includes(text) ||
            club.description.toLowerCase().includes(text) ||
            club.room.toLowerCase().includes(text)
        );
    }

    // Filter by category
    if (category) {
        clubs = clubs.filter(club =>
            club.category === category
        );
    }

    // Sort by name
    if (sort === "name") {
        clubs.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    // Sort by maximum members
    if (sort === "members") {
        clubs.sort((a, b) =>
            a.maxMembers - b.maxMembers
        );
    }

    // Descending order
    if (sort && order === "desc") {
        clubs.reverse();
    }

    return clubs;
}

async function getById(id) {
    return await repository.getById(id);
}

async function createClub(input) {
    return runWrite(async () => {
        const clubs = await repository.getAll();

        const duplicate = clubs.find(club =>
            club.name.toLowerCase() ===
            input.name.trim().toLowerCase()
        );

        if (duplicate) {
            const error = new Error("Club already exists");
            error.status = 409;
            throw error;
        }

        const now = new Date().toISOString();

        const club = {
            id: randomUUID(),
            name: input.name.trim(),
            category: input.category,
            description: input.description,
            meetingDay: input.meetingDay,
            room: input.room,
            maxMembers: Number(input.maxMembers),
            createdAt: now,
            updatedAt: now
        };

        clubs.push(club);

        await repository.saveAll(clubs);

        return club;
    });
}

async function updateClub(id, input) {
    return runWrite(async () => {
        const clubs = await repository.getAll();
        const index = clubs.findIndex(club => club.id === id);

        if (index === -1) {
            return null;
        }

        const duplicate = clubs.find(club =>
            club.id !== id &&
            club.name.toLowerCase() ===
            input.name.trim().toLowerCase()
        );

        if (duplicate) {
            const error = new Error("Club already exists");
            error.status = 409;
            throw error;
        }

        clubs[index] = {
            ...clubs[index],
            name: input.name.trim(),
            category: input.category,
            description: input.description,
            meetingDay: input.meetingDay,
            room: input.room,
            maxMembers: Number(input.maxMembers),
            updatedAt: new Date().toISOString()
        };

        await repository.saveAll(clubs);

        return clubs[index];
    });
}

async function deleteClub(id) {
    return runWrite(async () => {
        const clubs = await repository.getAll();
        const index = clubs.findIndex(club => club.id === id);

        if (index === -1) {
            return false;
        }

        clubs.splice(index, 1);

        await repository.saveAll(clubs);

        return true;
    });
}

module.exports = {
    getAll,
    getById,
    createClub,
    updateClub,
    deleteClub
};