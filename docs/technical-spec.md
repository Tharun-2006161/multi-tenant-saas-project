# Technical Specification

## Backend Structure
- controllers: API logic
- routes: API endpoints
- middleware: auth, roles, tenant isolation
- services: audit logging
- config: database and environment configuration

## Frontend Structure
- pages
- components
- auth context
- API service

## Development Setup
- Node.js 18+
- PostgreSQL 15
- Docker and Docker Compose

## Dockerized Development

The backend, frontend, and database are containerized using Docker.
All services can be started together using a single command:

docker-compose up -d
