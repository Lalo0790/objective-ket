# Objective KET
Weekly Cambridge A2 Key (KET) training. Every student has **5 exercises a week (15–20 min each)**, Monday to Friday (since 30 Nov 2026). Teacher review every **Friday** (Eduardo García).
- Static app (no build) → GitHub Pages. Modeled on `objective-ielts` (same architecture and security model).
- Backend: the same Supabase project as objective-ielts, with its own tables (`ket_*`), storage bucket (`ket-speaking`) and RLS. See `sql/schema.sql`.
- Per-student plan lives on `ket_profiles` (`exercises_per_week`, optional `start_date` and `study_days`). The shared `ket_settings` row (id=1) stays as Agustín's default calendar and must not be overwritten with another student's dates.
- Passwords: `/home/box/private/objective-ket.txt` (never commit).
- Plan: `content/weekN.js` (one file per week). Slots **a/b/c** (Reading & Writing, Listening, Speaking + Words) plus **d/e** (extra Reading, Writing & Words) = 5 a week. A profile with `exercises_per_week = 3` only gets a–c. `ket_profiles.five_from` keeps weeks that started before that date on 3 slots (Agustín: week 1, 19–29 Nov, stays 3). `plan.js` builds the calendar from the merged settings (start date, exam date, study days, exercises per week).
- Listening audio: `audio/*.mp3`, generated from the scripts inside the content files: `python3 tools/gen_audio.py`.
- Checks: `node tools/validate.mjs` (answer keys, gap counts, timing) · `python3 tools/test_e2e.py` (real backend, then `python3 tools/cleanup_test.py`).
- Local demo mode: empty `SUPABASE_URL` in `config.js` → data in localStorage.
- Placement test (`placement.js`): 40 multiple-choice questions, Pre-A1 → B1, four parts. Students with `ket_profiles.placement_required = true` (default for new students) must finish it before seeing their exercises; it resumes where they stopped. The result is saved in `ket_submissions` with `task_id = 'placement'` (score, level, per-part scores, every answer) and shows on the teacher panel above the weeks, and in the student's Progreso tab. Agustín and Eduardo Zamorano are set to `false`.
- New student: `python3 tools/mkstudent.py <user> "<Name>" [start_date] [3|5]` (appends the login to the private file, never prints the password).
