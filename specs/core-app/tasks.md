# Tasks: Core Todo Application

**Input**: Design documents from `specs/core-app/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Full Traceability**: All tasks are linked to their respective User Stories (US1, US2, US3) and designed for independent testing.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Initialize Next.js project with TypeScript, Tailwind CSS, and App Router
- [x] T002 [P] Configure environment variables in `.env.example` (DATABASE_URL, NEXTAUTH_SECRET)
- [x] T003 Initialize Prisma and configure `prisma/schema.prisma` with PostgreSQL provider
- [ ] T004 [P] Configure ESLint and Prettier for consistent code style

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [x] T005 Define `User` and `Todo` models in `prisma/schema.prisma`
- [x] T006 [P] Create Docker setup for local PostgreSQL in `docker-compose.yml`
- [ ] T007 Run initial Prisma migration and generate client: `npx prisma migrate dev`
- [x] T008 [P] Setup NextAuth.js configuration (Auth Options) in `src/lib/auth.ts`
- [x] T009 [P] Create database singleton client in `src/lib/db.ts`
- [x] T010 [P] Implement global error handling and standard API response utility in `src/lib/utils.ts`

**Checkpoint**: Foundation ready - database and auth infrastructure are live.

---

## Phase 3: User Story 1 - User Authentication (Priority: P1) 🎯 MVP

**Goal**: Enable users to register and log in to isolate their tasks.

**Independent Test**: Register a new user via `/register`, log in via `/login`, and verify a session cookie is issued and the user is redirected to the dashboard.

### Implementation for User Story 1

- [x] T011 [P] [US1] Create registration API route in `src/app/api/auth/register/route.ts`
- [x] T012 [P] [US1] Implement Bcrypt hashing for password storage in registration flow
- [x] T013 [P] [US1] Create registration form component in `src/components/auth/RegisterForm.tsx`
- [x] T014 [P] [US1] Create login page using NextAuth.js built-in or custom in `src/app/login/page.tsx`
- [x] T015 [US1] Implement middleware for protected routes (redirecting to login) in `src/middleware.ts`

**Checkpoint**: User Story 1 (Auth) is fully functional.

---

## Phase 4: User Story 2 - Todo Management (Priority: P1) 🎯 MVP

**Goal**: Allow logged-in users to manage their own tasks.

**Independent Test**: Create a todo, verify it appears in the list, toggle completion, and delete it. Refresh page to verify persistence.

### Implementation for User Story 2

- [x] T016 [P] [US2] Create Todo list API route (GET/POST) in `src/app/api/todos/route.ts`
- [x] T017 [P] [US2] Create Todo detail API route (PATCH/DELETE) in `src/app/api/todos/[id]/route.ts`
- [x] T018 [US2] Enforce `userId` check in all Todo API routes to ensure user owns the record
- [x] T019 [P] [US2] Create `TodoItem` component in `src/components/todo/TodoItem.tsx`
- [x] T020 [P] [US2] Create `CreateTodo` form component in `src/components/todo/CreateTodo.tsx`
- [x] T021 [US2] Implement Dashboard page to display user's todos in `src/app/dashboard/page.tsx`

**Checkpoint**: User Story 2 (CRUD) is fully functional for the logged-in user.

---

## Phase 5: User Story 3 - Data Isolation (Priority: P1)

**Goal**: Ensure users can NEVER see each other's data.

**Independent Test**: Log in with User A, create 3 todos. Log in with User B, verify 0 todos are visible. Attempt to PATCH a Todo ID from User A while logged in as User B; system must return 403/404.

### Implementation for User Story 3

- [x] T022 [US3] Add strict Prisma middleware or service-layer checks for `userId` on all queries
- [ ] T023 [P] [US3] Implement unit test for data isolation logic in `src/lib/__tests__/isolation.test.ts`
- [x] T024 [US3] Verify that session-based User ID is accurately retrieved in all server components

**Checkpoint**: Data isolation is verified and hardened.

---

## Phase 6: Polish & Cross-Cutting Concerns

- [x] T025 [P] Implement "Empty State" UI for users with no todos in `src/components/todo/EmptyState.tsx`
- [x] T026 [P] Add loading skeletons for better UX during navigation
- [x] T027 [P] Update `README.md` with project usage and architecture notes
- [x] T028 Final validation of `quickstart.md` steps

## Dependencies & Execution Order

### Phase Dependencies
- **Phase 1 & 2**: MUST be completed first.
- **Phase 3 (Auth)**: Precedes Todo creation as todos require a `userId`.
- **Phase 4 (CRUD)**: Can be developed once Auth is stable.
- **Phase 5 (Isolation)**: Refines the security of Phase 4.

### Parallel Opportunities
- T011, T012, T013 (Auth UI/API) can run in parallel.
- T019, T020 (Todo UI components) can run in parallel.
- T023 (Isolation tests) can be written as soon as the service layer exists.

## Implementation Strategy
1. **Foundation (Phases 1-2)**: Get the DB and Auth plumbing done.
2. **Horizontal Slice (Phase 3)**: Complete Registration and Login.
3. **Core Feature (Phase 4)**: Implement Todo CRUD.
4. **Hardening (Phase 5)**: Verify and lock down isolation.
