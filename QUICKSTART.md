# Quick Start Guide

Get the Dexterity website running in 5 minutes!

## Prerequisites

- Node.js 20+ installed
- Docker Desktop running
- Git installed

## 1. Set Up Environment

```bash
# Navigate to project
cd dexterity-website

# Copy environment file
cp .env.example .env

# (Optional) Edit .env if you want to change defaults
# The defaults work fine for local development
```

## 2. Start Infrastructure Services

```bash
# Start PostgreSQL, Redis, and MinIO
docker-compose -f docker-compose.dev.yml up -d

# Verify services are running
docker-compose -f docker-compose.dev.yml ps
```

You should see:
- ✅ dexterity-postgres-dev (port 5432)
- ✅ dexterity-redis-dev (port 6379)
- ✅ dexterity-minio-dev (ports 9000, 9001)

## 3. Install Dependencies

```bash
# Install all dependencies (root + frontend + backend)
npm install
```

This will install dependencies for:
- Root workspace
- Frontend (Next.js)
- Backend (NestJS)

## 4. Set Up Database

```bash
# Navigate to backend
cd backend

# Generate Prisma Client
npx prisma generate

# Run database migrations
npx prisma migrate dev --name init

# (Optional) Seed with sample data
npm run db:seed

# Return to root
cd ..
```

## 5. Start Development Servers

```bash
# Start both frontend and backend
npm run dev
```

Or start them separately:
```bash
# Terminal 1: Frontend
npm run dev:frontend

# Terminal 2: Backend
npm run dev:backend
```

## 6. Access the Application

Open your browser:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:4000
- **API Documentation**: http://localhost:4000/api/docs
- **MinIO Console**: http://localhost:9001 (login: minioadmin / minioadmin)

## 7. Test API Endpoints

```bash
# Test health endpoint
curl http://localhost:4000/api/health

# Should return: {"status":"ok"}
```

## What's Next?

### For Development

1. **Implement Authentication**
   - See `backend/src/modules/auth/` (needs implementation)
   - Configure NextAuth in `frontend/src/app/api/auth/`

2. **Create API Endpoints**
   - Services: `backend/src/modules/services/`
   - Courses: `backend/src/modules/courses/`
   - Docs: `backend/src/modules/docs/`

3. **Build Frontend Pages**
   - Services: `frontend/src/app/services/`
   - Courses: `frontend/src/app/courses/`
   - Docs: `frontend/src/app/docs/`

### For Deployment

See [DEPLOY.md](./docs/DEPLOY.md) for:
- Docker deployment
- Kubernetes deployment
- Cloud platform deployment

### For Pushing to GitHub

See [GIT_SETUP.md](./docs/GIT_SETUP.md) for:
- Creating GitHub repository
- Pushing code
- Setting up CI/CD

## Common Issues

### Port Already in Use

If ports 3000, 4000, 5432, 6379, or 9000 are already in use:

```bash
# Stop conflicting services
docker stop $(docker ps -q)

# Or change ports in docker-compose.dev.yml
```

### Database Connection Error

```bash
# Restart PostgreSQL
docker-compose -f docker-compose.dev.yml restart postgres

# Check logs
docker-compose -f docker-compose.dev.yml logs postgres
```

### Dependencies Not Installing

```bash
# Clear cache
rm -rf node_modules frontend/node_modules backend/node_modules
rm package-lock.json frontend/package-lock.json backend/package-lock.json

# Reinstall
npm install
```

### Prisma Client Not Found

```bash
cd backend
npx prisma generate
cd ..
```

## Useful Commands

```bash
# View all services
docker-compose -f docker-compose.dev.yml ps

# View logs
docker-compose -f docker-compose.dev.yml logs -f

# Stop all services
docker-compose -f docker-compose.dev.yml down

# Stop and remove volumes (clean slate)
docker-compose -f docker-compose.dev.yml down -v

# Run tests
npm run test

# Lint code
npm run lint

# Format code
npm run format

# View database in browser
cd backend && npx prisma studio
```

## Development Workflow

1. **Make changes** to frontend or backend code
2. **Hot reload** automatically updates the application
3. **Test changes** in browser
4. **Commit changes** with descriptive message
5. **Push to GitHub** regularly

## Project Structure Quick Reference

```
dexterity-website/
├── frontend/          # Next.js frontend
│   ├── src/app/      # Pages (App Router)
│   └── src/components/  # React components
├── backend/           # NestJS backend
│   ├── src/modules/  # Feature modules
│   └── prisma/       # Database schema
├── infra/            # Infrastructure
│   ├── docker/       # Dockerfiles
│   └── kubernetes/   # K8s manifests
└── docs/             # Documentation
```

## Getting Help

- **Documentation**: Check `docs/` folder
- **API Docs**: http://localhost:4000/api/docs (when backend is running)
- **Implementation Status**: [docs/IMPLEMENTATION_STATUS.md](./docs/IMPLEMENTATION_STATUS.md)
- **Deployment Guide**: [docs/DEPLOY.md](./docs/DEPLOY.md)

## Next Steps

1. ✅ **You're running!** The app is up at http://localhost:3000
2. 📖 **Read the docs**: Explore the `docs/` folder
3. 🎨 **Customize**: Update colors, content, and features
4. 🚀 **Deploy**: Follow [DEPLOY.md](./docs/DEPLOY.md) when ready

---

Happy coding! 🎉
