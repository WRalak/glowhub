@echo off
echo ============================================
echo    STARTING GLOWHUB COSMETICS COMPLETE
echo ============================================

echo.
echo [1/4] Starting MongoDB...
net start MongoDB

echo.
echo [2/4] Starting Backend Server...
start cmd /k "cd backend && npm run dev"

echo.
echo [3/4] Seeding Database...
timeout /t 3 /nobreak >nul
start cmd /k "cd backend && npm run seed"

echo.
echo [4/4] Starting Frontend...
timeout /t 5 /nobreak >nul
start cmd /k "cd frontend && npm run dev"

echo.
echo [5/5] Opening Browser...
timeout /t 8 /nobreak >nul
start http://localhost:3000

echo.
echo ============================================
echo    GLOWHUB IS NOW RUNNING!
echo ============================================
echo.
echo 🌐 Frontend: http://localhost:3000
echo ⚙️  Backend:  http://localhost:5000
echo 📊 API Health: http://localhost:5000/api/health
echo 📁 Admin: http://localhost:3000/admin
echo.
echo 👑 Admin Login:
echo    Email: admin@glowhub.com
echo    Password: Admin@123
echo.
echo 👤 Test User:
echo    Email: john@example.com
echo    Password: Password123
echo.
echo ============================================
echo.
echo Press any key to stop all services...
pause >nul

taskkill /F /IM node.exe >nul 2>&1
net stop MongoDB >nul 2>&1
echo All services stopped.