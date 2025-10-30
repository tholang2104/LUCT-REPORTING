# Organize Folders and Files - TODO List

## Backend Setup Folder Organization
- [x] Create backend/setup/ directory
- [x] Move schema.sql from root to backend/setup/
- [x] Move backend/setup_database.js to backend/setup/
- [x] Move backend/setup_database.sql to backend/setup/
- [x] Move backend/setup.sql to backend/setup/
- [x] Move backend/debug_database.js to backend/setup/
- [x] Move backend/test-db.js to backend/setup/

## Remove Duplicate and Unused Files
- [x] Remove duplicate backend/config/database.js (already removed)
- [x] Remove unused backend/controllers/report.js (already removed)

## Frontend Cleanup
- [x] Remove empty frontend/src/styles/ directory

## Scripts Organization
- [x] Create root scripts/ directory
- [x] Move setup.bat to scripts/

## Verification
- [x] Verify new folder structure is clean and logical
- [x] Ensure no broken references (check if any files import moved files)
- [x] Updated DatabaseView to match actual tables (reports, classes, courses, ratings, users, faculties)
- [x] Created backend/routes/ratings.js for ratings API endpoint
- [x] Added ratings route to server.js
- [x] Removed mock ratings endpoints from server.js
- [x] Updated server console logs to reflect actual endpoints
