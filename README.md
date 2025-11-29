# Dexterity Website - Production-Ready Full-Stack Application

[![CI](https://github.com/yourusername/dexterity-website/actions/workflows/ci.yml/badge.svg)](https://github.com/yourusername/dexterity-website/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A premium, production-ready personal/portfolio website with services, courses, documentation, and admin CMS capabilities. Built with modern technologies and best practices for scalability, security, and maintainability.

## 🌟 Features

- **Modern Tech Stack**: Next.js 14 (App Router), NestJS, PostgreSQL, Redis
- **Responsive Design**: Luxury Black/White/Silver theme with dark mode support
- **Full Authentication**: Role-based access control (Admin/Editor/User)
- **Admin CMS**: Complete content management for services, courses, and docs
- **File Upload**: S3-compatible storage integration (MinIO/AWS S3)
- **API Documentation**: Auto-generated Swagger/OpenAPI docs
- **Production-Ready Infrastructure**: Docker, Kubernetes, CI/CD
- **Security Hardened**: Helmet, rate limiting, CSRF protection, input validation
- **Monitoring & Observability**: Prometheus metrics, Sentry error tracking
- **Comprehensive Tests**: Unit, integration, and E2E tests
- **SEO Optimized**: Server-side rendering with Next.js

## 📋 Table of Contents

- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Development](#development)
- [Testing](#testing)
- [Deployment](#deployment)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Contributing](#contributing)

## 🏗️ Architecture

This is a monorepo containing:

- **Frontend**: Next.js 14 with TypeScript and TailwindCSS
- **Backend**: NestJS with TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Cache**: Redis for sessions and caching
- **Storage**: MinIO (dev) / S3 (production)
- **Infrastructure**: Docker, Kubernetes, GitHub Actions

### System Architecture

```
┌─────────────┐      ┌──────────────┐      ┌───────────────┐
│   Next.js   │─────▶│   NestJS API │─────▶│  PostgreSQL   │
│  Frontend   │      │   Backend    │      │   Database    │
└─────────────┘      └──────────────┘      └───────────────┘
                            │
                            ├─────▶  Redis (Cache/Sessions)
                            │
                            └─────▶  S3/MinIO (File Storage)
```

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **State Management**: React Query (TanStack Query)
- **Authentication**: NextAuth.js
- **Forms**: React Hook Form + Zod
- **HTTP Client**: Axios
- **Testing**: Jest, React Testing Library, Playwright

### Backend
- **Framework**: NestJS
- **Language**: TypeScript
- **Database ORM**: Prisma
- **Authentication**: JWT + Passport
- **Validation**: class-validator
- **API Docs**: Swagger/OpenAPI
- **Testing**: Jest, Supertest

### Infrastructure
- **Containerization**: Docker
- **Orchestration**: Kubernetes
- **CI/CD**: GitHub Actions
- **Monitoring**: Prometheus + Grafana
- **Error Tracking**: Sentry
- **Reverse Proxy**: Nginx (Ingress)
- **TLS**: cert-manager + Let's Encrypt

## 🚀 Getting Started

### Prerequisites

- Node.js >= 20.0.0
- npm >= 10.0.0
- Docker & Docker Compose
- Git

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/dexterity-website.git
   cd dexterity-website
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env
   # Edit .env and fill in your values
   ```

4. **Start infrastructure services** (PostgreSQL, Redis, MinIO):
   ```bash
   docker-compose -f docker-compose.dev.yml up -d
   ```

5. **Run database migrations**:
   ```bash
   cd backend
   npx prisma migrate dev
   npx prisma generate
   ```

6. **Seed the database** (optional):
   ```bash
   npm run db:seed
   ```

7. **Start development servers**:
   ```bash
   npm run dev
   ```

   This starts:
   - Frontend: http://localhost:3000
   - Backend: http://localhost:4000
   - API Docs: http://localhost:4000/api/docs
   - MinIO Console: http://localhost:9001

## 💻 Development

### Available Commands

```bash
# Root commands
npm run dev              # Start both frontend and backend
npm run build            # Build all projects
npm run test             # Run all tests
npm run lint             # Lint all code
npm run format           # Format code with Prettier

# Makefile commands
make dev                 # Start development environment
make build               # Build all projects
make test                # Run all tests
make docker-up           # Start Docker containers
make docker-down         # Stop Docker containers
make db-migrate          # Run database migrations
make db-seed             # Seed database
make deploy-dev          # Deploy to dev environment
```

### Environment Variables

See `.env.example` for all required environment variables.

Key variables:
- `DATABASE_URL`: PostgreSQL connection string
- `REDIS_URL`: Redis connection string
- `JWT_SECRET`: Secret for JWT tokens
- `NEXTAUTH_SECRET`: Secret for NextAuth
- `S3_*`: S3/MinIO configuration
- `SMTP_*`: Email configuration

## 🧪 Testing

### Unit Tests
```bash
npm run test:unit
```

### Integration Tests
```bash
npm run test:integration
```

### E2E Tests
```bash
npm run test:e2e
```

### Test Coverage
```bash
npm run test -- --coverage
```

## 🚢 Deployment

### Docker Deployment

1. **Build images**:
   ```bash
   docker-compose build
   ```

2. **Start all services**:
   ```bash
   docker-compose up -d
   ```

3. **Run migrations**:
   ```bash
   docker-compose exec backend npm run db:migrate:deploy
   ```

### Kubernetes Deployment

See [DEPLOY.md](./docs/DEPLOY.md) for detailed deployment instructions.

Quick start:
```bash
# Apply Kubernetes manifests
kubectl apply -f infra/kubernetes/

# Verify deployment
kubectl get pods
kubectl get services
kubectl get ingress
```

### CI/CD

GitHub Actions workflows are configured for:
- **CI**: Automated testing and linting on every push/PR
- **Build & Push**: Build and push Docker images on main branch
- **Deploy**: Deploy to production on version tags

## 📁 Project Structure

```
dexterity-website/
├── frontend/                # Next.js frontend application
│   ├── src/
│   │   ├── app/            # Next.js app router pages
│   │   ├── components/     # React components
│   │   ├── lib/            # Utilities and helpers
│   │   ├── types/          # TypeScript types
│   │   └── styles/         # Global styles
│   ├── public/             # Static assets
│   └── package.json
│
├── backend/                # NestJS backend application
│   ├── src/
│   │   ├── modules/        # Feature modules
│   │   ├── common/         # Shared code
│   │   ├── config/         # Configuration
│   │   └── prisma/         # Prisma service
│   ├── prisma/             # Database schema and migrations
│   ├── test/               # Test files
│   └── package.json
│
├── infra/                  # Infrastructure configuration
│   ├── docker/             # Dockerfiles
│   ├── kubernetes/         # K8s manifests
│   └── monitoring/         # Monitoring configs
│
├── docs/                   # Documentation
│   ├── API.md              # API documentation
│   ├── DEPLOY.md           # Deployment guide
│   └── ARCHITECTURE.md     # Architecture docs
│
├── .github/                # GitHub Actions workflows
│   └── workflows/
│
├── docker-compose.yml      # Production Docker Compose
├── docker-compose.dev.yml  # Development Docker Compose
├── Makefile                # Common commands
└── package.json            # Root package.json
```

## 📚 API Documentation

API documentation is auto-generated with Swagger and available at:
- Development: http://localhost:4000/api/docs
- Production: https://api.dexterity.it/docs

### Key Endpoints

#### Public Endpoints
- `GET /api/services` - List services
- `GET /api/services/:slug` - Get service detail
- `GET /api/courses` - List courses
- `GET /api/courses/:slug` - Get course detail
- `GET /api/docs` - List documentation
- `GET /api/docs/:slug` - Get doc detail
- `POST /api/contact` - Send contact message

#### Auth Endpoints
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

#### Admin Endpoints (Protected)
- `POST /api/services` - Create service
- `PUT /api/services/:id` - Update service
- `DELETE /api/services/:id` - Delete service
- Similar endpoints for courses and docs

## 🔒 Security

Security measures implemented:
- ✅ Helmet.js for secure HTTP headers
- ✅ CORS configuration
- ✅ Rate limiting (100 req/min)
- ✅ Input validation and sanitization
- ✅ CSRF protection
- ✅ SQL injection prevention (Prisma ORM)
- ✅ XSS protection
- ✅ Secure password hashing (bcrypt)
- ✅ JWT with HttpOnly cookies
- ✅ HTTPS enforcement
- ✅ Dependency scanning (Dependabot)

## 📊 Monitoring

- **Metrics**: Prometheus metrics at `/metrics`
- **Error Tracking**: Sentry integration
- **Logs**: Structured JSON logging
- **Health Checks**: `/api/health` endpoint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Dexterity Team** - [https://dexterity.it](https://dexterity.it)

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- NestJS team for the robust backend framework
- All open-source contributors

---

For detailed deployment instructions, see [DEPLOY.md](./docs/DEPLOY.md)
For API documentation, see [API.md](./docs/API.md)
For architecture details, see [ARCHITECTURE.md](./docs/ARCHITECTURE.md)
