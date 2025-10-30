@echo off
echo ====================================
echo LUCT REPORTING SYSTEM - DATABASE SETUP
echo ====================================
echo.

echo Starting XAMPP MySQL...
C:\xampp\mysql_start.bat

timeout /t 3

echo Setting up database...
cd backend
node setup/setup_database.js

echo.
echo Press any key to close...
pause >nul
                                          