#!/bin/bash

set -e

echo "====================================="
echo "CGATS Curve Smoother - Test Suite"
echo "====================================="
echo ""

# Test Backend
echo "🧪 Running Backend Tests..."
echo "----------------------------"
cd /home/engine/project

# Check if pytest is available
if ! command -v pytest &> /dev/null; then
    echo "⚠️  pytest not found. Installing dependencies..."
    python3 -m pip install --quiet --break-system-packages pytest httpx || {
        echo "❌ Failed to install test dependencies"
        exit 1
    }
fi

# Run backend tests
python3 -m pytest backend/tests -v --tb=short || {
    echo "❌ Backend tests failed"
    exit 1
}

echo ""
echo "✅ Backend tests passed!"
echo ""

# Test Frontend
echo "🧪 Running Frontend Tests..."
echo "----------------------------"
cd frontend

if [ ! -d "node_modules" ]; then
    echo "⚠️  node_modules not found. Installing dependencies..."
    npm install --quiet || {
        echo "❌ Failed to install frontend dependencies"
        exit 1
    }
fi

# Run frontend tests (non-interactive)
CI=true npm test -- --passWithNoTests || {
    echo "❌ Frontend tests failed"
    exit 1
}

echo ""
echo "✅ Frontend tests passed!"
echo ""
echo "====================================="
echo "🎉 All tests passed successfully!"
echo "====================================="
