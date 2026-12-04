#!/bin/bash
# Start both backend and frontend dev servers
echo "🚀 Starting MathExplorer..."
echo ""

# Start backend
echo "📦 Starting backend on port 3001..."
cd backend && npx tsx src/server.ts &
BACKEND_PID=$!

# Wait for backend
sleep 2

# Start frontend
echo "🎨 Starting frontend on port 5173..."
cd ../frontend && npx vite --host 0.0.0.0 &
FRONTEND_PID=$!

echo ""
echo "✅ MathExplorer is running!"
echo "   Frontend: http://localhost:5173"
echo "   Backend:  http://localhost:3001"
echo ""
echo "Press Ctrl+C to stop both servers."

# Trap Ctrl+C to kill both processes
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" SIGINT SIGTERM
wait
