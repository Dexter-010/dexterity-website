.PHONY: help dev build test lint format docker-build docker-up docker-down deploy clean

help: ## Show this help message
	@echo 'Usage: make [target]'
	@echo ''
	@echo 'Available targets:'
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  %-15s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

install: ## Install dependencies
	npm install

dev: ## Start development environment
	npm run dev

build: ## Build all projects
	npm run build

test: ## Run all tests
	npm run test

test-unit: ## Run unit tests
	npm run test:unit

test-integration: ## Run integration tests
	npm run test:integration

test-e2e: ## Run end-to-end tests
	npm run test:e2e

lint: ## Lint code
	npm run lint

format: ## Format code
	npm run format

docker-build: ## Build Docker images
	docker-compose build

docker-up: ## Start Docker containers
	docker-compose up -d

docker-down: ## Stop Docker containers
	docker-compose down

docker-dev: ## Start development Docker environment
	docker-compose -f docker-compose.dev.yml up

docker-logs: ## View Docker logs
	docker-compose logs -f

deploy-dev: ## Deploy to development environment
	@echo "Deploying to development..."
	kubectl apply -f infra/kubernetes/dev/

deploy-staging: ## Deploy to staging environment
	@echo "Deploying to staging..."
	kubectl apply -f infra/kubernetes/staging/

deploy-prod: ## Deploy to production environment
	@echo "Deploying to production..."
	kubectl apply -f infra/kubernetes/prod/

clean: ## Clean build artifacts
	rm -rf node_modules
	rm -rf frontend/.next frontend/node_modules
	rm -rf backend/dist backend/node_modules
	rm -rf coverage

db-migrate: ## Run database migrations
	npm run db:migrate --workspace=backend

db-seed: ## Seed database with sample data
	npm run db:seed --workspace=backend

db-reset: ## Reset database
	npm run db:reset --workspace=backend
