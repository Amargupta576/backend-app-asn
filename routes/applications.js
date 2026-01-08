
const express = require("express");
const db = require("../db");

const router = express.Router();

const transt = {
  ELIGIBLE: ["APPLIED"],
  APPLIED: ["REJECTED"]
};

router.get("/:id", (req, res) => {
  const id = req.params.id;

  db.get("SELECT * FROM applications WHERE id = ?", [id], (err, app) => {
    if (!app) return res.status(404).json({ error: "Not found" });

    db.all("SELECT * FROM application_logs WHERE application_id = ?", [id], (e, logs) => {
      res.json({ ...app, audit_log: logs });
    });
  });
});

router.post("/:id/transition", (req, res) => {
  const { to_state } = req.body;
  const id = req.params.id;

  db.get("SELECT state FROM applications WHERE id = ?", [id], (err, row) => {
    if (!row) return res.status(404).json({ error: "Not found" });

    const from = row.state;
    if (!transt[from] || !transt[from].includes(to_state)) {
      return res.status(400).json({ error: "Invalid transition" });
    }

    db.run("UPDATE applications SET state = ? WHERE id = ?", [to_state, id]);
    db.run(`INSERT INTO application_logs(application_id, from_state, to_state)
            VALUES (?,?,?)`, [id, from, to_state]);

    res.json({ status: "OK", from, to: to_state });
  });
});

module.exports = router;
