const fs = require("node:fs/promises");
const path = require("node:path");

const filePath = path.join(__dirname, "../data/clubs.json");

async function getAll() {
    const data = await fs.readFile(filePath, "utf8");
    return JSON.parse(data);
}

async function getById(id) {
    const clubs = await getAll();
    return clubs.find(club => club.id === id);
}

async function saveAll(clubs) {
    await fs.writeFile(
        filePath,
        JSON.stringify(clubs, null, 2),
        "utf8"
    );
}

module.exports = {
    getAll,
    getById,
    saveAll
};