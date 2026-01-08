# Sample API Calls

This document demonstrates how to interact with the Job Application Backend
using curl. Example responses are included to illustrate expected behavior.

---

## 1. Apply to a Job

curl -X POST http://localhost:3000/jobs/job-1/apply ^
-H "Content-Type: application/json" ^
-d "{\"user_id\":\"user-123\",\"cgpa\":8.1,\"branch\":\"CSE\",\"resume_text\":\"backend node api\"}"

---

## 2. Fetch Application Details

curl http://localhost:3000/applications/<application_id>

---

## 3. Transition Application State (ELIGIBLE → APPLIED)

curl -X POST http://localhost:3000/applications/<application_id>/transition ^
-H "Content-Type: application/json" ^
-d "{\"to_state\":\"APPLIED\"}"

---

## 4. Transition Application State (APPLIED → REJECTED)

curl -X POST http://localhost:3000/applications/<application_id>/transition ^
-H "Content-Type: application/json" ^
-d "{\"to_state\":\"REJECTED\"}"

---

## 5. Invalid State Transition Example

curl -X POST http://localhost:3000/applications/<application_id>/transition ^
-H "Content-Type: application/json" ^
-d "{\"to_state\":\"ELIGIBLE\"}"