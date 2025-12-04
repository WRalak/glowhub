@echo off
echo 🚀 Starting GlowHub Cosmetics E-commerce...

echo 📦 Installing backend dependencies...
cd backend
call npm install

echo 📦 Installing frontend dependencies...
cd ../frontend
call npm install

echo 🚀 Starting backend server...
start cmd /k "cd backend && npm run dev"

echo 🚀 Starting frontend server...
start cmd /k "cd frontend && npm run dev"

echo ✅ GlowHub is starting...
echo 🌐 Backend: http://localhost:5000
echo 🌐 Frontend: http://localhost:3000
echo 📊 Admin: http://localhost:3000/admin
echo 📧 Admin Login: admin@glowhub.com / Admin@123

pause