
const express = require("express");
const { v4: uuid } = require("uuid");
const db = require("../db");

const router = express.Router();

function calculateATS(resume) {
  const keywords = ["node", "backend", "api"];
  return keywords.reduce((score, k) =>
    resume.toLowerCase().includes(k) ? score + 10 : score, 0);
}

router.post("/:job_id/apply", (req, res) => {
  const { user_id, cgpa, branch, resume_text } = req.body;
  const jobId = req.params.job_id;

  db.get("SELECT * FROM jobs WHERE id = ?", [jobId], (err, job) => {
    if (!job) return res.status(404).json({ error: "Job not found" });

    const branches = job.allowed_branches.split(",");
    const appId = uuid();

    if (cgpa < job.min_cgpa || !branches.includes(branch)) {
      db.run(`INSERT INTO applications VALUES (?,?,?,?,?,?,?,?,?)`, [
        appId, jobId, user_id, cgpa, branch, resume_text, null,
        "REJECTED", "Eligibility criteria failed"
      ]);
      return res.json({ application_id: appId, status: "REJECTED" });
    }

    const ats = calculateATS(resume_text);

    db.run(`INSERT INTO applications VALUES (?,?,?,?,?,?,?,?,?)`, [
      appId, jobId, user_id, cgpa, branch, resume_text, ats,
      "ELIGIBLE", null
    ]);

    db.run(`INSERT INTO application_logs(application_id, from_state, to_state)
            VALUES (?,?,?)`, [appId, "CREATED", "ELIGIBLE"]);

    res.json({ application_id: appId, ats_score: ats, state: "ELIGIBLE" });
  });
});

module.exports = router;
