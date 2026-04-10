@echo off
REM Contact Management System - Quick Start Script (Windows)
REM This script automates setup and testing

echo ==========================================
echo Contact Management System - Quick Start
echo ==========================================
echo.

REM Install dependencies for all versions
echo Installing dependencies...
call npm install
call npm --prefix versions\v1 install
call npm --prefix versions\v2 install
call npm --prefix versions\v3 install

echo.
echo [OK] Dependencies installed
echo.

REM Display instructions
echo ==========================================
echo Starting servers...
echo ==========================================
echo.
echo Run these commands in separate terminal windows:
echo.
echo Terminal 1 (v1 on port 3001):
echo   npm run start:v1
echo.
echo Terminal 2 (v2 on port 3002):
echo   npm run start:v2
echo.
echo Terminal 3 (v3 on port 3003):
echo   npm run start:v3
echo.

echo.
echo Or run all together with:
echo   npm run start:all
echo.

echo ==========================================
echo Docker Commands
echo ==========================================
echo.
echo Build Docker images:
echo   cd versions\v1 ^&^& docker build -t contact-management-system:v1 .
echo   cd ..\v2 ^&^& docker build -t contact-management-system:v2 .
echo   cd ..\v3 ^&^& docker build -t contact-management-system:v3 .
echo.

echo ==========================================
echo Kubernetes Commands
echo ==========================================
echo.
echo Deploy to Kubernetes:
echo   kubectl apply -f k8s\v1-deployment.yaml
echo   kubectl apply -f k8s\v1-service.yaml
echo   kubectl apply -f k8s\v2-deployment.yaml
echo   kubectl apply -f k8s\v2-service.yaml
echo   kubectl apply -f k8s\v3-deployment.yaml
echo   kubectl apply -f k8s\v3-service.yaml
echo.
echo Check status:
echo   kubectl get deployments
echo   kubectl get svc
echo   kubectl get pods
echo.

echo ==========================================
echo [OK] Setup complete!
echo ==========================================
pause
