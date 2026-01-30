@echo off
echo Starting ExplainFirst Application...
echo.

echo [1/2] Starting Backend (Spring Boot)...
start "ExplainFirst Backend" cmd /k "cd explainfirst-backend && set GEMINI_API_KEY=your-gemini-api-key-here && mvn spring-boot:run"

echo [2/2] Starting Frontend (React)...
timeout /t 5 /nobreak > nul
start "ExplainFirst Frontend" cmd /k "cd explainfirst-frontend && npm start"

echo.
echo Both services are starting...
echo Backend: http://localhost:8080
echo Frontend: http://localhost:3000
echo.
pause