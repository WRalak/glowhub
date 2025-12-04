#!/bin/bash

# Deployment script for GlowHub Cosmetics

set -e

echo "🚀 Starting GlowHub deployment..."

# Pull latest changes
echo "📥 Pulling latest changes..."
git pull origin main

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm ci --only=production

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd ../frontend
npm ci

# Build frontend
echo "🏗️ Building frontend..."
npm run build

# Restart PM2 processes
echo "🔄 Restarting PM2 processes..."
cd ../backend
pm2 restart ecosystem.config.js --env production

echo "✅ Deployment complete!"