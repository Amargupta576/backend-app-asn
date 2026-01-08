# Job Application Backend 

It implements a  backend service that models a real-world
job application pipeline. 

---

## Application State Model

Applications follow a **strict, validated state machine**:

CREATED → ELIGIBLE → APPLIED → REJECTED

### State Definitions

- **CREATED**
  - Internal state at application creation
  - Not externally visible
  - Used to bootstrap the lifecycle

- **ELIGIBLE**
  - Candidate has passed eligibility checks
  - ATS score is generated at this stage

- **APPLIED**
  - Candidate has formally applied
  - Awaiting further review

- **REJECTED (Terminal)**
  - Application is permanently closed
  - No further transitions allowed

### Important Rules

- State transitions are explicitly validated
- Illegal transitions are rejected with errors
- REJECTED is a terminal state
- Re-applying requires a new application ID

---

## Why the APIs Are Designed This Way

### POST /jobs/:job_id/apply
- Combines eligibility validation and application creation
- Prevents invalid applications from entering the system
- Ensures fail-fast behavior
- Creates a clean boundary between eligibility and review stages

### POST /applications/:application_id/transition
- Makes state changes explicit
- Prevents hidden or implicit transitions
- Enforces the state machine centrally
- Improves auditability and debuggability

### GET /applications/:application_id
- Returns the full source of truth
- Includes current state, ATS score, and full audit history
- Designed for compliance, debugging, and observability

---

## How Eligibility Rules Are Enforced

Eligibility is evaluated **once**, during the apply flow.

### Rules
- Minimum CGPA per job
- Allowed branches per job

### Behavior
- If eligibility fails:
  - Application is immediately marked REJECTED
  - Clear eligibility_reason is stored
  - ATS scoring is skipped
- If eligibility passes:
  - Application moves to ELIGIBLE
  - ATS score is generated

This approach avoids wasted computation and mirrors real ATS systems.

---

## ATS Scoring (Stub)

ATS scoring is intentionally simple and deterministic:
- Keyword-based scoring on resume text
- Pure function with no side effects

### Why this design?
- Easy to replace with ML later
- Safe to move to async processing
- Testable and predictable

---

## Audit Log (Append-Only)

All state transitions are recorded in an append-only audit log.

### Benefits
- Full historical trace
- Compliance-friendly
- Easy debugging and replay
- No destructive updates

The audit log is treated as the **historical source of truth**.

---

## Where Async Workers Would Fit

### ATS Scoring
- Can be moved to a background worker (queue-based)
- Application can enter a `SCORING_PENDING` state (if extended)

### Notifications
- Triggered on state changes
- Fired from audit log events

### Architecture Evolution
- API writes state + event
- Worker consumes event
- Worker updates derived fields (ATS, notifications)

This keeps the core API fast and scalable.

---

## How This Scales

- Stateless API servers → horizontal scaling
- SQLite → PostgreSQL migration ready
- State machine logic centralized
- Async workers decouple heavy tasks

---

## Running the Project

```bash
npm install
npm start
