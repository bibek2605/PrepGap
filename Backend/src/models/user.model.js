const { db } = require("../config/database")

function toUser(row) {
    if (!row) return null
    return {
        _id: row.id,
        username: row.username,
        email: row.email,
        password: row.password,
        apiKey: row.api_key,
    }
}

function findByUsernameOrEmail(username, email) {
    return toUser(db.prepare("SELECT * FROM users WHERE username = ? OR email = ?").get(username, email))
}

function findByEmail(email) {
    return toUser(db.prepare("SELECT * FROM users WHERE email = ?").get(email))
}

function findById(id) {
    return toUser(db.prepare("SELECT * FROM users WHERE id = ?").get(id))
}

function create({ username, email, password }) {
    const result = db.prepare("INSERT INTO users (username, email, password) VALUES (?, ?, ?)").run(username, email, password)
    return findById(result.lastInsertRowid)
}

function setApiKey(id, apiKey) {
    db.prepare("UPDATE users SET api_key = ? WHERE id = ?").run(apiKey, id)
}

module.exports = { findByUsernameOrEmail, findByEmail, findById, create, setApiKey }
