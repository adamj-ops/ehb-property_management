# Agent Notes - Property Management App

## Project Context
This is a property management application built with the Ship framework, which is a full-stack monorepo solution combining Next.js for the frontend and Koa.js for the backend API.

## Key Technologies
- **Frontend**: Next.js with TypeScript
- **Backend**: Koa.js with TypeScript
- **Database**: PostgreSQL (based on migration files)
- **Package Manager**: pnpm
- **Build Tool**: Turbo
- **Deployment**: Digital Ocean Apps
- **Infrastructure**: Pulumi

## Project Structure Understanding
- `apps/web/`: Next.js frontend application
- `apps/api/`: Koa.js backend API
- `packages/`: Shared packages including:
  - `app-types`: TypeScript type definitions
  - `schemas`: Validation schemas
  - `app-constants`: Application constants
  - `mailer`: Email templates and utilities
  - `enums`: Application enums

## Development Setup
- Node.js v22.19.0 (LTS) is required
- Uses pnpm for package management
- Docker support for containerized development
- Git hooks configured with Husky

## Authentication System
The app appears to have a complete authentication system with:
- User registration and login
- Password reset functionality
- Email verification
- Token-based authentication

## Database
- PostgreSQL database with migration system
- Migration files located in `apps/api/src/migrator/migrations/`
- Database schema defined in `packages/schemas/`

## Important Files to Review
- `package.json`: Root package configuration
- `turbo.json`: Build orchestration configuration
- `docker-compose.yml`: Local development setup
- `apps/api/src/app.ts`: Main API application entry point
- `apps/web/src/pages/_app.page.tsx`: Next.js app configuration

## Development Commands
- `pnpm run start`: Start the development server
- `pnpm run build`: Build the application
- `pnpm run test`: Run tests
- `pnpm run lint`: Run linting

## Environment Setup
- Environment variables need to be configured
- Database connection settings required
- Email service configuration needed
- Authentication secrets required
