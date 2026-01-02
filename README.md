# Agentic Multi-User Todo Application

A modern, multi-user todo application built with Next.js, TypeScript, and Prisma. This project was developed using a strict Spec-Driven Development (SDD) workflow with Claude Code.

## Features
- **User Authentication**: Secure registration and login using NextAuth.js.
- **Todo CRUD**: Fully authenticated task management (Create, Read, Update, Delete).
- **Data Isolation**: Strict multi-user isolation enforced at the application and database layers.
- **Modern UI**: Responsive dashboard built with Tailwind CSS and Lucide icons.

## Tech Stack
- **Frontend**: Next.js 14 (App Router)
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Auth**: NextAuth.js (Auth.js)
- **Styling**: Tailwind CSS

## Getting Started

### 1. Prerequisites
- Node.js 18+
- Docker (for local database)

### 2. Physical Setup
Start the local PostgreSQL database:
```bash
docker-compose up -d
```

### 3. Environment Variables
Create a `.env` file:
```text
DATABASE_URL="postgresql://postgres:password@localhost:5432/todo_db?schema=public"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
```

### 4. Installation & DB Sync
```bash
npm install
npx prisma migrate dev --name init
```

### 5. Run
```bash
npm run dev
```

## Architecture Notes
- All business logic for data isolation is implemented in the API routes using server sessions.
- Defensive query patterns ensure users can only modify records where `userId` matches the session.
- UI components are organized in `src/components/` and separated by domain (auth, todo).
