# API Contracts: Core Todo Application

All API paths are prefixed with `/api`. Authenticated endpoints require a valid session cookie (handled by NextAuth.js).

## Auth Endpoints

### POST /api/auth/register
Register a new user.
- **Request**: `{ email, password, name? }`
- **Response**: `201 Created` - `{ id, email, name }`
- **Error**: `400 Bad Request` (Email exists)

## Todo Endpoints

### GET /api/todos
List all todos for the authenticated user.
- **Request**: Auth required.
- **Response**: `200 OK` - `Array<Todo>`
- **Isolation**: Returns ONLY todos where `userId === session.user.id`.

### POST /api/todos
Create a new todo.
- **Request**: Auth required. Body: `{ title, description? }`
- **Response**: `201 Created` - `Todo`

### PATCH /api/todos/:id
Update an existing todo (toggle completion, change title).
- **Request**: Auth required. Body: `{ title?, description?, isCompleted? }`
- **Response**: `200 OK` - `Updated Todo`
- **Error**: `403 Forbidden` (If Todo belongs to another user), `404 Not Found`.

### DELETE /api/todos/:id
Remove a todo.
- **Request**: Auth required.
- **Response**: `204 No Content`
- **Error**: `403 Forbidden` (If Todo belongs to another user), `404 Not Found`.

## Non-Functional Requirements
- **JSON Format**: All requests/responses must use application/json.
- **Rate Limiting**: [Optional for MVP] 100 requests per minute per IP.
- **Error Handling**: Standardize error response: `{ error: "Message string" }`.
