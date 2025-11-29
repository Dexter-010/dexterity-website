# Deployment Guide

This guide covers deploying the Dexterity website to production environments.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Local Docker Deployment](#local-docker-deployment)
- [Kubernetes Deployment](#kubernetes-deployment)
- [Cloud Platform Deployment](#cloud-platform-deployment)
- [Database Setup](#database-setup)
- [Environment Configuration](#environment-configuration)
- [SSL/TLS Configuration](#ssltls-configuration)
- [Monitoring Setup](#monitoring-setup)
- [Troubleshooting](#troubleshooting)

## Prerequisites

### Required Tools
- Docker >= 24.0
- kubectl >= 1.28
- Kubernetes cluster (GKE, EKS, AKS, or self-hosted)
- Domain name with DNS access
- SSL certificate (or cert-manager for automated Let's Encrypt)

### Required Accounts
- Container registry (GitHub Container Registry, Docker Hub, or cloud provider)
- Cloud provider account (optional, for managed services)
- Sentry account (for error tracking)
- SMTP service (for emails)

## Local Docker Deployment

### Step 1: Prepare Environment

1. Copy environment file:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` with production values:
   ```bash
   # IMPORTANT: Change all secrets!
   JWT_SECRET=your-production-jwt-secret
   NEXTAUTH_SECRET=your-production-nextauth-secret
   ADMIN_PASSWORD=your-secure-admin-password

   # Database
   DATABASE_URL=postgresql://dexterity:secure_password@postgres:5432/dexterity_db

   # Email
   SMTP_HOST=smtp.gmail.com
   SMTP_USER=your-email@gmail.com
   SMTP_PASSWORD=your-app-password
   ```

### Step 2: Build and Start Services

```bash
# Build Docker images
docker-compose build

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f
```

### Step 3: Initialize Database

```bash
# Run migrations
docker-compose exec backend npm run db:migrate:deploy

# Seed initial data
docker-compose exec backend npm run db:seed
```

### Step 4: Verify Deployment

```bash
# Check service health
curl http://localhost:4000/api/health
curl http://localhost:3000

# View running containers
docker-compose ps

# Check logs for errors
docker-compose logs backend
docker-compose logs frontend
```

The application should now be accessible at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:4000
- API Docs: http://localhost:4000/api/docs
- MinIO Console: http://localhost:9001

## Kubernetes Deployment

### Step 1: Prepare Kubernetes Cluster

Choose your platform:

#### Google Kubernetes Engine (GKE)
```bash
gcloud container clusters create dexterity-cluster \
  --region us-central1 \
  --num-nodes 3 \
  --machine-type n1-standard-2 \
  --enable-autoscaling \
  --min-nodes 3 \
  --max-nodes 10
```

#### Amazon EKS
```bash
eksctl create cluster \
  --name dexterity-cluster \
  --region us-east-1 \
  --nodegroup-name standard-workers \
  --node-type t3.medium \
  --nodes 3 \
  --nodes-min 3 \
  --nodes-max 10
```

#### Azure AKS
```bash
az aks create \
  --resource-group dexterity-rg \
  --name dexterity-cluster \
  --node-count 3 \
  --enable-addons monitoring \
  --generate-ssh-keys
```

### Step 2: Install Required Add-ons

#### Install Nginx Ingress Controller
```bash
kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.8.2/deploy/static/provider/cloud/deploy.yaml
```

#### Install cert-manager (for SSL)
```bash
kubectl apply -f https://github.com/cert-manager/cert-manager/releases/download/v1.13.3/cert-manager.yaml
```

#### Create ClusterIssuer for Let's Encrypt
```bash
cat <<EOF | kubectl apply -f -
apiVersion: cert-manager.io/v1
kind: ClusterIssuer
metadata:
  name: letsencrypt-prod
spec:
  acme:
    server: https://acme-v02.api.letsencrypt.org/directory
    email: admin@dexterity.it
    privateKeySecretRef:
      name: letsencrypt-prod
    solvers:
    - http01:
        ingress:
          class: nginx
EOF
```

### Step 3: Create Secrets

```bash
# Create secrets from environment variables
kubectl create secret generic dexterity-secrets \
  --from-literal=database-url="postgresql://user:pass@postgres:5432/db" \
  --from-literal=redis-url="redis://redis:6379" \
  --from-literal=jwt-secret="your-jwt-secret" \
  --from-literal=nextauth-secret="your-nextauth-secret" \
  --from-literal=s3-access-key="your-s3-key" \
  --from-literal=s3-secret-key="your-s3-secret" \
  --from-literal=smtp-password="your-smtp-password" \
  --from-literal=sentry-dsn="your-sentry-dsn"
```

### Step 4: Deploy Database (if not using managed service)

```bash
# Create PostgreSQL deployment
kubectl apply -f - <<EOF
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: postgres
spec:
  serviceName: postgres
  replicas: 1
  selector:
    matchLabels:
      app: postgres
  template:
    metadata:
      labels:
        app: postgres
    spec:
      containers:
      - name: postgres
        image: postgres:16-alpine
        env:
        - name: POSTGRES_USER
          value: "dexterity"
        - name: POSTGRES_PASSWORD
          valueFrom:
            secretKeyRef:
              name: dexterity-secrets
              key: postgres-password
        - name: POSTGRES_DB
          value: "dexterity_db"
        ports:
        - containerPort: 5432
        volumeMounts:
        - name: postgres-data
          mountPath: /var/lib/postgresql/data
  volumeClaimTemplates:
  - metadata:
      name: postgres-data
    spec:
      accessModes: [ "ReadWriteOnce" ]
      resources:
        requests:
          storage: 20Gi
---
apiVersion: v1
kind: Service
metadata:
  name: postgres
spec:
  ports:
  - port: 5432
  selector:
    app: postgres
EOF
```

### Step 5: Deploy Application

```bash
# Deploy all Kubernetes resources
kubectl apply -f infra/kubernetes/deployment.yaml
kubectl apply -f infra/kubernetes/service.yaml
kubectl apply -f infra/kubernetes/hpa.yaml
kubectl apply -f infra/kubernetes/ingress.yaml
```

### Step 6: Configure DNS

Get the Ingress IP address:
```bash
kubectl get ingress dexterity-ingress
```

Add DNS A records:
```
dexterity.it          A    <INGRESS-IP>
www.dexterity.it      A    <INGRESS-IP>
api.dexterity.it      A    <INGRESS-IP>
```

### Step 7: Run Database Migrations

```bash
# Get backend pod name
kubectl get pods

# Run migrations
kubectl exec -it <backend-pod-name> -- npm run db:migrate:deploy

# Seed database (optional)
kubectl exec -it <backend-pod-name> -- npm run db:seed
```

### Step 8: Verify Deployment

```bash
# Check pod status
kubectl get pods

# Check deployment rollout
kubectl rollout status deployment/dexterity-backend
kubectl rollout status deployment/dexterity-frontend

# Check logs
kubectl logs -l app=dexterity,component=backend
kubectl logs -l app=dexterity,component=frontend

# Test endpoints
curl https://api.dexterity.it/api/health
curl https://dexterity.it
```

## Cloud Platform Deployment

### Deploy to Google Cloud Platform

1. **Build and push images**:
   ```bash
   gcloud builds submit --tag gcr.io/PROJECT_ID/dexterity-backend ./backend
   gcloud builds submit --tag gcr.io/PROJECT_ID/dexterity-frontend ./frontend
   ```

2. **Update deployment with GCR images**:
   Edit `infra/kubernetes/deployment.yaml` to use GCR images:
   ```yaml
   image: gcr.io/PROJECT_ID/dexterity-backend:latest
   ```

3. **Deploy**:
   ```bash
   kubectl apply -f infra/kubernetes/
   ```

### Deploy to AWS

1. **Push to ECR**:
   ```bash
   aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com

   docker tag dexterity-backend ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/dexterity-backend
   docker push ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/dexterity-backend
   ```

2. **Use RDS for PostgreSQL**:
   Create an RDS PostgreSQL instance and update DATABASE_URL secret

3. **Use ElastiCache for Redis**:
   Create an ElastiCache Redis cluster and update REDIS_URL secret

### Deploy to Azure

1. **Push to ACR**:
   ```bash
   az acr login --name dexterityregistry
   docker tag dexterity-backend dexterityregistry.azurecr.io/dexterity-backend
   docker push dexterityregistry.azurecr.io/dexterity-backend
   ```

2. **Use Azure Database for PostgreSQL**
3. **Use Azure Cache for Redis**

## Environment Configuration

### Production Environment Variables

```bash
# Application
NODE_ENV=production
APP_URL=https://dexterity.it
API_URL=https://api.dexterity.it

# Database (use managed service in production)
DATABASE_URL=postgresql://user:pass@db.region.rds.amazonaws.com:5432/dexterity_db

# Redis (use managed service in production)
REDIS_URL=redis://cache.region.cache.amazonaws.com:6379

# Secrets (MUST be changed from defaults)
JWT_SECRET=<generate-with-openssl-rand-base64-32>
NEXTAUTH_SECRET=<generate-with-openssl-rand-base64-32>

# Email
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=<your-sendgrid-api-key>

# S3 (use AWS S3 or compatible service)
S3_ENDPOINT=https://s3.amazonaws.com
S3_ACCESS_KEY=<your-access-key>
S3_SECRET_KEY=<your-secret-key>
S3_BUCKET=dexterity-uploads
S3_REGION=us-east-1

# Monitoring
SENTRY_DSN=<your-sentry-dsn>
```

## SSL/TLS Configuration

SSL is automatically handled by cert-manager and Let's Encrypt. The ingress configuration requests certificates automatically.

To verify SSL:
```bash
# Check certificate
kubectl get certificate

# Describe certificate for details
kubectl describe certificate dexterity-tls
```

## Monitoring Setup

### Prometheus

```bash
# Install Prometheus
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm install prometheus prometheus-community/prometheus

# Expose Prometheus
kubectl port-forward svc/prometheus-server 9090:80
```

### Grafana

```bash
# Install Grafana
helm repo add grafana https://grafana.github.io/helm-charts
helm install grafana grafana/grafana

# Get admin password
kubectl get secret grafana -o jsonpath="{.data.admin-password}" | base64 --decode

# Expose Grafana
kubectl port-forward svc/grafana 3000:80
```

## Scaling

### Manual Scaling

```bash
# Scale backend
kubectl scale deployment dexterity-backend --replicas=5

# Scale frontend
kubectl scale deployment dexterity-frontend --replicas=5
```

### Auto-scaling

HPA (Horizontal Pod Autoscaler) is configured in `infra/kubernetes/hpa.yaml`:
- Scales based on CPU (70%) and memory (80%) usage
- Min replicas: 3
- Max replicas: 10

## Backup and Restore

### Database Backup

```bash
# Backup
kubectl exec -it postgres-0 -- pg_dump -U dexterity dexterity_db > backup.sql

# Restore
kubectl exec -i postgres-0 -- psql -U dexterity dexterity_db < backup.sql
```

### Automated Backups

For production, use managed database services with automated backups:
- AWS RDS: Automated daily backups
- Google Cloud SQL: Automated daily backups
- Azure Database: Automated daily backups

## Troubleshooting

### Pods not starting

```bash
# Check pod status
kubectl get pods

# Describe pod for events
kubectl describe pod <pod-name>

# Check logs
kubectl logs <pod-name>
```

### Database connection issues

```bash
# Test database connectivity
kubectl exec -it <backend-pod> -- psql $DATABASE_URL

# Check secrets
kubectl get secret dexterity-secrets -o yaml
```

### SSL certificate issues

```bash
# Check certificate status
kubectl describe certificate dexterity-tls

# Check cert-manager logs
kubectl logs -n cert-manager deployment/cert-manager
```

### Performance issues

```bash
# Check resource usage
kubectl top pods
kubectl top nodes

# Check HPA status
kubectl get hpa
```

## Rollback

```bash
# Rollback to previous version
kubectl rollout undo deployment/dexterity-backend
kubectl rollout undo deployment/dexterity-frontend

# Rollback to specific revision
kubectl rollout undo deployment/dexterity-backend --to-revision=2
```

## Health Checks

All deployments include liveness and readiness probes:
- Liveness: Ensures pod is alive
- Readiness: Ensures pod is ready to serve traffic

Endpoints:
- Backend: `/api/health`
- Frontend: `/`

---

For more information, see:
- [Architecture Documentation](./ARCHITECTURE.md)
- [API Documentation](./API.md)
- [Main README](../README.md)
