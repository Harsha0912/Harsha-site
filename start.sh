#!/bin/bash

# Start script for Harsha's portfolio site

echo "🚀 Starting Harsha's Portfolio Site..."
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

# Start the development server
echo "🌐 Opening site at http://localhost:3000"
echo "Press Ctrl+C to stop the server"
echo ""

npm run dev