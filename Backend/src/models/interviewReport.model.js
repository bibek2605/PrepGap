const { db } = require("../config/database")

function toReport(row) {
    if (!row) return null
    return {
        _id: row.id,
        user: row.user_id,
        reportName: row.report_name,
        jobDescription: row.job_description,
        resume: row.resume,
        matchScore: row.match_score,
        technicalQuestions: JSON.parse(row.technical_questions),
        behavioralQuestions: JSON.parse(row.behavioral_questions),
        skillGaps: JSON.parse(row.skill_gaps),
        preparationPlan: JSON.parse(row.preparation_plan).map((p, i) => ({ _id: `${row.id}-${i}`, ...p })),
        createdAt: row.created_at,
        updatedAt: row.updated_at,
    }
}

function findById(id) {
    return toReport(db.prepare("SELECT * FROM interview_reports WHERE id = ?").get(id))
}

function create(data) {
    const result = db.prepare(`
        INSERT INTO interview_reports
            (user_id, job_description, resume, match_score,
             technical_questions, behavioral_questions, skill_gaps, preparation_plan)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
        data.user,
        data.jobDescription,
        data.resume ?? null,
        data.matchScore ?? null,
        JSON.stringify(data.technicalQuestions || []),
        JSON.stringify(data.behavioralQuestions || []),
        JSON.stringify(data.skillGaps || []),
        JSON.stringify(data.preparationPlan || [])
    )
    return findById(result.lastInsertRowid)
}

function findByUser(userId) {
    return db.prepare("SELECT * FROM interview_reports WHERE user_id = ? ORDER BY id").all(userId).map(toReport)
}

function rename(id, userId, reportName) {
    const result = db.prepare(
        "UPDATE interview_reports SET report_name = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?"
    ).run(reportName, id, userId)
    return result.changes ? findById(id) : null
}

module.exports = { create, findByUser, rename, findById }
