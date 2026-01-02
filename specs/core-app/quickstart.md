# Quickstart: Core Todo Application

## Prerequisites
- Node.js 18+
- Docker Desktop (for local PostgreSQL)

## Setup Steps
1. **Infrastructure**:
   ```bash
   docker run --name todo-db -e POSTGRES_PASSWORD=password -p 5432:5432 -d postgres
   ```

2. **Environment Variables**:
   Create a `.env` file in the project root:
   ```text
   DATABASE_URL="postgresql://postgres:password@localhost:5432/todo_db?schema=public"
   NEXTAUTH_SECRET="your-secret-here"
   NEXTAUTH_URL="http://localhost:3000"
   ```

3. **Install Dependencies**:
   ```bash
   npm install
   ```

4. **Initialize Database**:
   ```bash
   npx prisma migrate dev --name init
   ```

5. **Start Development Server**:
   ```bash
   npm run dev
   ```

## Key Commands
- `npm run dev`: Start Next.js dev server.
- `npx prisma studio`: Open GUI to view/edit database.
- `npm test`: Run tests (once implemented).
