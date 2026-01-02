# Data Model: Core Todo Application

## Entities

### User
Represents a registered user of the application.

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String (UUID/CUID) | Primary Key | Unique, Auto-gen |
| email | String | User's email address | Unique, Indexed |
| passwordHash | String | Bcrypt hashed password | Not Null |
| name | String? | Optional display name | - |
| createdAt | DateTime | Timestamp of registration | Default: now() |
| updatedAt | DateTime | Timestamp of last modification| Updated on change |

### Todo
Represents an individual task belonging to a user.

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String (UUID/CUID) | Primary Key | Unique, Auto-gen |
| userId | String (UUID/CUID) | Foreign Key to User.id | Not Null, Indexed |
| title | String | Task title | Not Null, MinLength: 1 |
| description | String? | Optional details | - |
| isCompleted | Boolean | Status of completion | Default: false |
| createdAt | DateTime | Timestamp of creation | Default: now() |
| updatedAt | DateTime | Timestamp of last modification| Updated on change |

## Relationships
- **User (1) <-> Todo (N)**: A User can have multiple Todos; a Todo belongs to exactly one User.
- **Cascade Delete**: Deleting a User MUST delete all associated Todos (enforced via DB constraints).

## Validation Rules
- **Email**: Must be a valid email format.
- **Password**: Must be hashed before storage.
- **Todo Title**: Cannot be empty or purely whitespace.
- **Access Control**: Every database query for Todos MUST include a `where { userId: current_user_id }` clause.
