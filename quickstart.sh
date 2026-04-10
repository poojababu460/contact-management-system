#!/bin/bash
# Contact Management System - Quick Start Script
# This script automates setup and testing

echo "=========================================="
echo "Contact Management System - Quick Start"
echo "=========================================="
echo ""

# Install dependencies for all versions
echo "Installing dependencies..."
npm install
npm --prefix versions/v1 install
npm --prefix versions/v2 install
npm --prefix versions/v3 install

echo "✅ Dependencies installed"
echo ""

# Start servers (requires running in separate terminals)
echo "Starting servers..."
echo ""
echo "ℹ️  Run these commands in separate terminals:"
echo ""
echo "Terminal 1 (v1 on port 3001):"
echo "  npm run start:v1"
echo ""
echo "Terminal 2 (v2 on port 3002):"
echo "  npm run start:v2"
echo ""
echo "Terminal 3 (v3 on port 3003):"
echo "  npm run start:v3"
echo ""

# Or use concurrently (if installed globally)
echo "OR run all together:"
echo "  npm run start:all"
echo ""

echo "=========================================="
echo "Testing the API"
echo "=========================================="
echo ""

# Wait a moment for servers to start
sleep 2

echo "Testing v1 endpoints..."
echo "GET /"
curl -s -X GET http://localhost:3001/ | jq '.'
echo ""

echo "Adding contact to v1..."
curl -s -X POST http://localhost:3001/add \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","phone":"9876543210","email":"john@example.com"}' | jq '.'
echo ""

echo "Getting all contacts from v1..."
curl -s -X GET http://localhost:3001/contacts | jq '.'
echo ""

echo "=========================================="
echo "Docker Commands"
echo "=========================================="
echo ""
echo "Build Docker images:"
echo "  cd versions/v1 && docker build -t contact-management-system:v1 ."
echo "  cd versions/v2 && docker build -t contact-management-system:v2 ."
echo "  cd versions/v3 && docker build -t contact-management-system:v3 ."
echo ""

echo "=========================================="
echo "Kubernetes Commands"
echo "=========================================="
echo ""
echo "Deploy to Kubernetes:"
echo "  kubectl apply -f k8s/v1-deployment.yaml"
echo "  kubectl apply -f k8s/v1-service.yaml"
echo "  kubectl apply -f k8s/v2-deployment.yaml"
echo "  kubectl apply -f k8s/v2-service.yaml"
echo "  kubectl apply -f k8s/v3-deployment.yaml"
echo "  kubectl apply -f k8s/v3-service.yaml"
echo ""
echo "Check status:"
echo "  kubectl get deployments"
echo "  kubectl get svc"
echo "  kubectl get pods"
echo ""

echo "=========================================="
echo "✅ Setup complete!"
echo "=========================================="
