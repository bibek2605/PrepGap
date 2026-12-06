const { DatabaseSync } = require("node:sqlite")
const path = require("path")

const dbPath = process.env.DB_PATH || path.join(__dirname, "..", "..", "data.db")
const db = new DatabaseSync(dbPath)

function ConnectDB() {
    db.exec(`
        PRAGMA journal_mode = WAL;

        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL UNIQUE,
            email TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL,
            api_key TEXT NOT NULL DEFAULT ''
        );

        CREATE TABLE IF NOT EXISTS blacklist_tokens (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            token TEXT NOT NULL,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
        CREATE INDEX IF NOT EXISTS idx_blacklist_token ON blacklist_tokens(token);

        CREATE TABLE IF NOT EXISTS interview_reports (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL REFERENCES users(id),
            report_name TEXT NOT NULL DEFAULT 'Untitled report',
            job_description TEXT NOT NULL,
            resume TEXT,
            match_score INTEGER,
            technical_questions TEXT NOT NULL DEFAULT '[]',
            behavioral_questions TEXT NOT NULL DEFAULT '[]',
            skill_gaps TEXT NOT NULL DEFAULT '[]',
            preparation_plan TEXT NOT NULL DEFAULT '[]',
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
            updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
        CREATE INDEX IF NOT EXISTS idx_reports_user ON interview_reports(user_id);
    `)
    console.log("database connected")
}

module.exports = ConnectDB
module.exports.db = db
