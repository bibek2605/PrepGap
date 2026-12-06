const { db } = require("../config/database")

function add(token) {
    db.prepare("INSERT INTO blacklist_tokens (token) VALUES (?)").run(token)
}

function has(token) {
    return !!db.prepare("SELECT 1 FROM blacklist_tokens WHERE token = ?").get(token)
}

module.exports = { add, has }
