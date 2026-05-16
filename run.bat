@echo off
cd backend
call npm install
cd ..\frontend
call npm install
cd ..
echo Setup complete. Starting services...
start cmd /k "mongod"
timeout /t 5 /nobreak >nul
start cmd /k "cd backend && npm start"
timeout /t 3 /nobreak >nul
start cmd /k "cd frontend && npm run dev"
echo Services started!
pause