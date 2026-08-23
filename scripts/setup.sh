#!/bin/bash
# AglaStep AI Local Environment Setup Script

echo "=== Initializing AglaStep AI Development Environment ==="

# Copy .env files
echo "Creating .env files from templates..."
cp .env.example .env
cp backend/.env.example backend/.env
cp ai-service/.env.example ai-service/.env
cp frontend/.env.example frontend/.env

# Install Backend Dependencies
echo "Installing Node backend dependencies..."
cd backend && npm install && cd ..

# Install Frontend Dependencies
echo "Installing Frontend dependencies..."
cd frontend && npm install && cd ..

# Install Python AI Service Dependencies
echo "Installing Python AI Service dependencies..."
cd ai-service
if [ ! -d "venv" ]; then
    python3 -m venv venv
fi
source venv/bin/activate
pip install -r requirements.txt
cd ..

echo "=== AglaStep AI Setup Complete! ==="
