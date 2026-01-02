# Decisions

## Decision: Core Tech Stack Selection
**Selection**:
- **Frontend/Backend**: Next.js (App Router) with TypeScript.
- **Database**: PostgreSQL.
- **ORM**: Prisma.
- **Styling**: Tailwind CSS.
- **Authentication**: NextAuth.js (Auth.js).

**Rationale**:
1. **Consistency**: TypeScript across the whole stack allows for shared types and reduces cognitive load during code generation.
2. **AI-Friendly**: Prisma provides a clear schema (Source of Truth) that Claude can easily reason about to generate 100% type-safe queries.
3. **Productive**: Next.js App Router enforces modularity and provides a unified structure for both UI and API routes.
4. **Reliable**: PostgreSQL handles relational data isolation (User -> Todos) more robustly than NoSQL for this use case.

**Alternatives Considered**:
- **Express + Vite**: Rejected due to higher setup complexity and lack of unified structure.
- **FastAPI**: Rejected to keep the stack mono-language (TS).
- **MongoDB**: Rejected because relational constraints provide better data safety for multi-user isolation.

## Decision: Development Environment
**Selection**: Docker for local PostgreSQL.

**Rationale**: Provides a consistent development environment without requiring local database installation, matching the "Production-Oriented" principle.
