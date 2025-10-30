# LUCT Faculty Reporting System (DIWA2110)

## Overview
A web reporting application for lecturers to submit weekly lecture reports, and for students/PL/PRL to monitor.

## Tech
Frontend: React, Bootstrap
Backend: Node.js, Express
DB: MySQL

## Setup (local)
1. Clone repo / unzip.
2. Backend:
   - cd backend
   - npm install
   - copy `.env.example` to `.env` and set DB credentials and JWT_SECRET
   - run `npm run dev` (requires nodemon) or `npm start`
3. Frontend:
   - cd frontend
   - npm install
   - copy `.env.example` to `.env` and set `REACT_APP_API_BASE` if needed
   - `npm start`
4. Import `schema.sql` into MySQL (using phpMyAdmin or mysql CLI)

## Features
- Register/Login (JWT)
- Lecturer reporting form (data entry)
- Module-based dashboards (Student, Lecturer, PL, PRL)
- Search per module
- Export reports to Excel
- Charts and monitoring graphs

## Notes
- Seeded passwords in `schema.sql` are plaintext for demo; use the register endpoint to create real users or hash them before production.
- Do not commit `.env` with secrets.
