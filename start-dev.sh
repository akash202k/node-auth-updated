#!/bin/bash

echo "🚀 Starting Notes App Development Environment"
echo "=============================================="

# Function to check if a port is in use
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null ; then
        echo "❌ Port $1 is already in use"
        return 1
    else
        echo "✅ Port $1 is available"
        return 0
    fi
}

# Check if ports are available
echo "Checking ports..."
check_port 3000 || exit 1
check_port 5000 || exit 1

echo ""
echo "📦 Installing dependencies..."
npm run install:all

echo ""
echo "🔧 Setting up database..."
cd backend
npm run prisma:generate
cd ..

echo ""
echo "🌐 Starting services..."
echo "Frontend will be available at: http://localhost:3000"
echo "Backend API will be available at: http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

# Start both services concurrently
npm run dev
