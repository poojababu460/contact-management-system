# Quick Command Reference

## 🚀 Development Commands

### Start All Versions
```bash
npm run start:all
```

### Start Individual Versions
```bash
npm run start:v1   # Port 3001
npm run start:v2   # Port 3002
npm run start:v3   # Port 3003
```

### Install All Dependencies
```bash
npm run install:all
```

---

## 🧪 Testing Commands

### Test v1 Endpoints
```bash
# Get home
curl http://localhost:3001/

# Add contact
curl -X POST http://localhost:3001/add \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","phone":"9876543210","email":"john@example.com"}'

# Get all contacts
curl http://localhost:3001/contacts
```

### Test v2 Endpoints
```bash
# Add contact
curl -X POST http://localhost:3002/add \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Smith","phone":"9123456789","email":"jane@example.com"}'

# Edit contact (replace 1234567890 with actual contact ID)
curl -X PUT http://localhost:3002/edit/1234567890 \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"janedoe@example.com"}'

# Delete contact
curl -X DELETE http://localhost:3002/delete/1234567890

# Get all contacts
curl http://localhost:3002/contacts
```

### Test v3 Endpoints
```bash
# Add contact
curl -X POST http://localhost:3003/add \
  -H "Content-Type: application/json" \
  -d '{"name":"Bob Wilson","phone":"8765432109","email":"bob@example.com"}'

# Simple search
curl "http://localhost:3003/search?query=bob"

# Advanced search
curl -X POST http://localhost:3003/search/advanced \
  -H "Content-Type: application/json" \
  -d '{"name":"","phone":"8765432109","email":""}'

# Get all contacts
curl http://localhost:3003/contacts
```

---

## 🐋 Docker Commands

### Build Images
```bash
cd versions/v1 && docker build -t contact-management-system:v1 .
cd ../v2 && docker build -t contact-management-system:v2 .
cd ../v3 && docker build -t contact-management-system:v3 .
```

### Tag for DockerHub
```bash
docker tag contact-management-system:v1 YOUR_USERNAME/contact-management-system:v1
docker tag contact-management-system:v2 YOUR_USERNAME/contact-management-system:v2
docker tag contact-management-system:v3 YOUR_USERNAME/contact-management-system:v3
```

### Login and Push
```bash
docker login
docker push YOUR_USERNAME/contact-management-system:v1
docker push YOUR_USERNAME/contact-management-system:v2
docker push YOUR_USERNAME/contact-management-system:v3
```

### Run Locally
```bash
docker run -p 3001:3001 contact-management-system:v1
docker run -p 3002:3002 contact-management-system:v2
docker run -p 3003:3003 contact-management-system:v3
```

### Stop All Containers
```bash
docker stop $(docker ps -q)
```

---

## ☸️ Kubernetes Commands

### Deploy All
```bash
kubectl apply -f k8s/v1-deployment.yaml
kubectl apply -f k8s/v1-service.yaml
kubectl apply -f k8s/v2-deployment.yaml
kubectl apply -f k8s/v2-service.yaml
kubectl apply -f k8s/v3-deployment.yaml
kubectl apply -f k8s/v3-service.yaml
```

### Check Status
```bash
# List deployments
kubectl get deployments

# List services
kubectl get svc

# List pods
kubectl get pods

# Get detailed info
kubectl get svc -o wide
kubectl get pods -o wide
```

### View Logs
```bash
# v1 logs
kubectl logs -f deployment/contact-management-v1

# v2 logs
kubectl logs -f deployment/contact-management-v2

# v3 logs
kubectl logs -f deployment/contact-management-v3

# Specific pod
kubectl logs -f pod/POD_NAME
```

### Debug
```bash
# Describe deployment
kubectl describe deployment contact-management-v1

# Describe pod
kubectl describe pod POD_NAME

# Get events
kubectl get events --sort-by='.lastTimestamp'

# Get pod details
kubectl get pod POD_NAME -o yaml
```

### Scale Deployments
```bash
# Scale v1 to 3 replicas
kubectl scale deployment contact-management-v1 --replicas=3

# Scale v2 to 3 replicas
kubectl scale deployment contact-management-v2 --replicas=3

# Scale v3 to 3 replicas
kubectl scale deployment contact-management-v3 --replicas=3
```

### Update Image (if needed)
```bash
kubectl set image deployment/contact-management-v1 \
  contact-management-v1=YOUR_USERNAME/contact-management-system:v1 \
  --record
```

### Delete Deployments
```bash
kubectl delete deployment contact-management-v1
kubectl delete deployment contact-management-v2
kubectl delete deployment contact-management-v3
kubectl delete service contact-management-v1-service
kubectl delete service contact-management-v2-service
kubectl delete service contact-management-v3-service
```

### Port Forward (for testing)
```bash
# Forward v1
kubectl port-forward svc/contact-management-v1-service 3001:3001

# Forward v2
kubectl port-forward svc/contact-management-v2-service 3002:3002

# Forward v3
kubectl port-forward svc/contact-management-v3-service 3003:3003
```

---

## 🔄 Git Commands

### Initial Setup
```bash
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

### Commit Changes
```bash
git add .
git commit -m "feat: Complete contact management system v1, v2, v3"
git push origin main
```

### Create Separate Branches
```bash
git checkout -b feature/v1-add-view
git add .
git commit -m "feat: v1 - add and view contacts"
git push origin feature/v1-add-view

# Create pull request on GitHub
```

---

## 📊 Monitoring Commands

### Check Disk Usage
```bash
# Docker
docker system df

# Kubernetes
kubectl top nodes
kubectl top pods
```

### View Resource Usage  
```bash
kubectl describe node NODE_NAME
```

### Monitor in Real-time
```bash
watch 'kubectl get pods'
watch 'kubectl top pods'
```

---

## 🛠️ Troubleshooting Commands

### Port Already in Use (Windows)
```bash
# Find process using port
netstat -ano | findstr :3001

# Kill process (replace PID)
taskkill /PID PID_NUMBER /F
```

### Port Already in Use (Linux/Mac)
```bash
# Find process
lsof -i :3001

# Kill process
kill -9 PID_NUMBER
```

### Check Node Version
```bash
node --version
npm --version
```

### Clear Docker Cache
```bash
docker system prune -a
```

### Rebuild Without Cache
```bash
docker build -t contact-management-system:v1 --no-cache versions/v1
```

### Get Shell Access to Container
```bash
kubectl exec -it POD_NAME -- sh
```

---

## 📝 Documentation Files

- `README.md` - Complete project documentation
- `PROJECT-AUDIT-REPORT.md` - Detailed audit results
- `PROJECT-STATUS.md` - Project status overview
- `COMMANDS.md` - This file

---

## 💡 Common Workflows

### Complete Local Testing
```bash
# Install dependencies
npm run install:all

# Start all versions (in separate terminals)
npm run start:v1 &
npm run start:v2 &
npm run start:v3 &

# Run tests
curl http://localhost:3001/
curl http://localhost:3002/
curl http://localhost:3003/
```

### Build & Push to Docker
```bash
# Build all
cd versions/v1 && docker build -t contact-management-system:v1 .
cd ../v2 && docker build -t contact-management-system:v2 .
cd ../v3 && docker build -t contact-management-system:v3 .

# Tag all
docker tag contact-management-system:v1 YOUR_USERNAME/contact-management-system:v1
docker tag contact-management-system:v2 YOUR_USERNAME/contact-management-system:v2
docker tag contact-management-system:v3 YOUR_USERNAME/contact-management-system:v3

# Push all
docker login
docker push YOUR_USERNAME/contact-management-system:v1
docker push YOUR_USERNAME/contact-management-system:v2
docker push YOUR_USERNAME/contact-management-system:v3
```

### Deploy to Kubernetes
```bash
# Update image names in YAML files first
sed -i 's/contact-management-system/YOUR_USERNAME\/contact-management-system/g' k8s/*.yaml

# Apply manifests
kubectl apply -f k8s/

# Verify deployment
kubectl get deployments
kubectl get svc
kubectl get pods
```

---

## 🔗 Useful Links

- [Express.js Documentation](https://expressjs.com/)
- [Docker Documentation](https://docs.docker.com/)
- [Kubernetes Documentation](https://kubernetes.io/docs/)
- [Jenkins Documentation](https://www.jenkins.io/doc/)

---

Generated: April 9, 2026
