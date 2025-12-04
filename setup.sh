#!/bin/bash

# Setup script for GlowHub Cosmetics

set -e

echo "🔧 Setting up GlowHub Cosmetics..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18 or higher."
    exit 1
fi

echo "📦 Installing dependencies..."

# Backend setup
echo "Setting up backend..."
cd backend
npm install

# Frontend setup
echo "Setting up frontend..."
cd ../frontend
npm install

echo "📝 Creating environment files..."

# Create .env files if they don't exist
cd ../backend
if [ ! -f .env ]; then
    cp .env.example .env
    echo "⚠️  Please update backend/.env with your configuration"
fi

cd ../frontend
if [ ! -f .env ]; then
    cp .env.example .env
    echo "⚠️  Please update frontend/.env with your configuration"
fi

echo "✅ Setup complete!"
echo ""
echo "To start the application:"
echo "1. Update the .env files in both backend and frontend directories"
echo "2. Start MongoDB (mongod)"
echo "3. Run 'npm run dev' in backend directory"
echo "4. Run 'npm run dev' in frontend directory"
echo "5. Open http://localhost:3000 in your browser"