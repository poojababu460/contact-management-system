# Contact Management System

A multi-version contact management application demonstrating full DevOps lifecycle including development, containerization, and Kubernetes deployment.

## Project Overview

This project implements a **Contact Management System** in three progressive versions:

### **Version 1 (v1)** - Basic Features
- **Port:** 3001
- **Features:** 
  - Add contacts (name, phone, email)
  - View all contacts

### **Version 2 (v2)** - CRUD Operations
- **Port:** 3002
- **Features:** 
  - All v1 features
  - Edit existing contacts
  - Delete contacts

### **Version 3 (v3)** - Advanced Search
- **Port:** 3003
- **Features:**
  - All v2 features
  - Search by name, phone, or email
  - Advanced search with filters

---

## Technology Stack

- **Backend:** Node.js + Express.js
- **Containerization:** Docker
- **Orchestration:** Kubernetes
- **CI/CD:** Jenkins
- **Version Control:** Git & GitHub

---

## Project Structure

```
contact-management-system/
├── versions/
│   ├── v1/
│   │   ├── app.js
│   │   ├── package.json
│   │   └── Dockerfile
│   ├── v2/
│   │   ├── app.js
│   │   ├── package.json
│   │   └── Dockerfile
│   └── v3/
│       ├── app.js
│       ├── package.json
│       └── Dockerfile
├── k8s/
│   ├── v1-deployment.yaml
│   ├── v1-service.yaml
│   ├── v2-deployment.yaml
│   ├── v2-service.yaml
│   ├── v3-deployment.yaml
│   └── v3-service.yaml
├── Jenkinsfile
├── package.json
└── README.md
```

---

## Setup & Installation

### Prerequisites
- Node.js (v18+)
- Docker
- Kubernetes (kubectl)
- Jenkins (optional, for CI/CD)
- Git

### 1. Clone Repository
```bash
git clone https://github.com/YOUR_USERNAME/contact-management-system.git
cd contact-management-system
```

### 2. Install Dependencies
```bash
# Install root dependencies
npm install

# Install all version dependencies
npm run install:all
```

### 3. Run Locally

#### Start All Versions
```bash
npm run start:all
```

#### Start Individual Version
```bash
npm run start:v1  # Port 3001
npm run start:v2  # Port 3002
npm run start:v3  # Port 3003
```

---

## API Endpoints

### **v1 Endpoints**

#### Add Contact
```bash
POST http://localhost:3001/add
Content-Type: application/json

{
  "name": "John Doe",
  "phone": "9876543210",
  "email": "john@example.com"
}
```

#### View All Contacts
```bash
GET http://localhost:3001/contacts
```

---

### **v2 Endpoints** (includes v1 + edit/delete)

#### Edit Contact
```bash
PUT http://localhost:3002/edit/1234567890
Content-Type: application/json

{
  "name": "Jane Doe",
  "phone": "9876543210",
  "email": "jane@example.com"
}
```

#### Delete Contact
```bash
DELETE http://localhost:3002/delete/1234567890
```

---

### **v3 Endpoints** (includes v1, v2 + search)

#### Simple Search
```bash
GET http://localhost:3003/search?query=john
```

#### Advanced Search
```bash
POST http://localhost:3003/search/advanced
Content-Type: application/json

{
  "name": "john",
  "phone": "",
  "email": ""
}
```

---

## Docker Deployment

### Build Docker Images
```bash
# Build v1
cd versions/v1
docker build -t contact-management-system:v1 .

# Build v2
cd ../v2
docker build -t contact-management-system:v2 .

# Build v3
cd ../v3
docker build -t contact-management-system:v3 .
```

### Tag for DockerHub
```bash
docker tag contact-management-system:v1 YOUR_USERNAME/contact-management-system:v1
docker tag contact-management-system:v2 YOUR_USERNAME/contact-management-system:v2
docker tag contact-management-system:v3 YOUR_USERNAME/contact-management-system:v3
```

### Push to DockerHub
```bash
docker login
docker push YOUR_USERNAME/contact-management-system:v1
docker push YOUR_USERNAME/contact-management-system:v2
docker push YOUR_USERNAME/contact-management-system:v3
```

### Run Docker Containers Locally
```bash
# v1
docker run -p 3001:3001 contact-management-system:v1

# v2
docker run -p 3002:3002 contact-management-system:v2

# v3
docker run -p 3003:3003 contact-management-system:v3
```

---

## Kubernetes Deployment

### 1. Update Container Image Names
Edit the Kubernetes YAML files and update `image:` field with your DockerHub username:

```yaml
# In each deployment file
image: YOUR_USERNAME/contact-management-system:vX
```

### 2. Deploy to Kubernetes
```bash
# Deploy v1
kubectl apply -f k8s/v1-deployment.yaml
kubectl apply -f k8s/v1-service.yaml

# Deploy v2
kubectl apply -f k8s/v2-deployment.yaml
kubectl apply -f k8s/v2-service.yaml

# Deploy v3
kubectl apply -f k8s/v3-deployment.yaml
kubectl apply -f k8s/v3-service.yaml
```

### 3. Verify Deployments
```bash
# Check deployments
kubectl get deployments

# Check services
kubectl get svc

# Check pods
kubectl get pods

# View logs
kubectl logs -f deployment/contact-management-v1
kubectl logs -f deployment/contact-management-v2
kubectl logs -f deployment/contact-management-v3
```

### 4. Access Services
```bash
# Get service details
kubectl get svc -o wide

# Access via NodePort (if running locally)
# v1: http://localhost:30001
# v2: http://localhost:30002
# v3: http://localhost:30003
```

---

## Jenkins Pipeline

The `Jenkinsfile` provides CI/CD automation:

### Pipeline Steps
1. **Checkout** - Clone repository
2. **Build Images** - Build Docker images for selected version
3. **Push to DockerHub** - Push tagged images to Docker registry
4. **Deploy to Kubernetes** - Apply K8s manifests

### Configure Jenkins
1. Create new Pipeline job
2. Set source to GitHub
3. Set script path to `Jenkinsfile`
4. Add Docker credentials (credentialsId: `docker-credentials`)
5. Configure Kubernetes kubeconfig

### Run Pipeline
```
Select VERSION parameter (v1, v2, v3, or all)
Click Build
```

---

## Git Workflow

### Create Separate Branches for Each Version
```bash
# Create branches
git checkout -b feature/v1-add-edit-delete
git checkout -b feature/v2-edit-delete
git checkout -b feature/v3-search

# Commit and push
git add .
git commit -m "feat: v1 - Add and View contacts"
git push origin feature/v1-add-edit-delete
```

### Merge to Main
```bash
git checkout main
git pull origin main
git merge feature/v1-add-edit-delete
git push origin main
```

---

## Testing

### Manual Testing with cURL

#### Add Contact
```bash
curl -X POST http://localhost:3001/add \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","phone":"9876543210","email":"john@example.com"}'
```

#### Get Contacts
```bash
curl http://localhost:3001/contacts
```

#### Edit Contact (v2+)
```bash
curl -X PUT http://localhost:3002/edit/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","phone":"9876543210","email":"jane@example.com"}'
```

#### Search (v3)
```bash
curl http://localhost:3003/search?query=john
```

---

## Environment Variables

Currently, the application uses in-memory storage. For production, you can add:

- `DATABASE_URL` - Database connection string
- `NODE_ENV` - Environment (development/production)
- `PORT` - Custom port number

---

## Troubleshooting

### Port Already in Use
```bash
# Find process using port 3001
lsof -i :3001

# Kill process
kill -9 <PID>
```

### Docker Image Not Found
```bash
# Rebuild and re-tag image
docker build -t YOUR_USERNAME/contact-management-system:v1 ./versions/v1
docker push YOUR_USERNAME/contact-management-system:v1
```

### Kubernetes Deployment Errors
```bash
# Check pod status
kubectl describe pod <pod-name>

# Check logs
kubectl logs <pod-name>

# Check events
kubectl get events --sort-by='.lastTimestamp'
```

---

## Future Enhancements

- [ ] Add persistent database (MongoDB/PostgreSQL)
- [ ] Add authentication & authorization
- [ ] Add unit & integration tests
- [ ] Add API documentation (Swagger)
- [ ] Add logging & monitoring
- [ ] Add health checks
- [ ] Add rate limiting

---

## Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to GitHub
5. Create Pull Request

---

## License

ISC

---

## Author

Your Name

---

## Support

For issues and questions, please create an issue on GitHub.
