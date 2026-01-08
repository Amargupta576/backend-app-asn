
const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./database.sqlite");

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS jobs (
    id TEXT PRIMARY KEY,
    min_cgpa REAL,
    allowed_branches TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS applications (
    id TEXT PRIMARY KEY,
    job_id TEXT,
    user_id TEXT,
    cgpa REAL,
    branch TEXT,
    resume_text TEXT,
    ats_score INTEGER,
    state TEXT,
    eligibility_reason TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS application_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    application_id TEXT,
    from_state TEXT,
    to_state TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`INSERT OR IGNORE INTO jobs VALUES (
    'job-1', 7.0, 'CSE,ECE,IT'
  )`);
});

module.exports = db;
