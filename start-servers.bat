@echo off
title Job Portal - Start Servers
echo Starting Django Backend on http://localhost:8000...
start "Backend Server" cmd /k "cd backend && python manage.py runserver 0.0.0.0:8000"
echo.
echo Starting React Frontend on http://localhost:5173...
start "Frontend Dev Server" cmd /k "cd frontend && npm run dev"
echo.
echo Both servers started successfully!
echo Backend: http://localhost:8000
echo Frontend: http://localhost:5173 (open in browser)
pause
