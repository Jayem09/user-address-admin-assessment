# User Address Admin Assessment

Full-stack assessment project for managing users and their associated addresses.

## Tech Stack

- Backend: Java 17+, Spring Boot 3, Maven
- Frontend: React, Vite, Material UI
- Data: In-memory runtime list seeded with example users and addresses

## Project Structure

```text
backend/   Spring Boot base service
frontend/  React + MUI admin interface
```

## Backend Setup

From the project root:

```bash
cd backend
mvn spring-boot:run
```

The API runs at:

```text
http://localhost:8080
```

Useful endpoints:

- `GET /api/users` - list users with nested addresses
- `GET /api/users/{userId}` - get a specific user profile
- `PUT /api/users/{userId}` - update email, first name, and last name
- `POST /api/users/{userId}/addresses` - add an address to a user
- `PUT /api/users/{userId}/addresses/{addressId}` - update one address
- `DELETE /api/users/{userId}/addresses/{addressId}` - remove one address

Run backend tests:

```bash
cd backend
mvn test
```

## Frontend Setup

Open a second terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

The web app runs at:

```text
http://localhost:5173
```

If the API is hosted somewhere else, set:

```bash
VITE_API_BASE_URL=http://localhost:8080/api npm run dev
```

Run frontend checks:

```bash
cd frontend
npm run lint
npm run build
```

## Design Choices

- I modeled the backend around the real workflow: a user profile owns a one-to-many list of addresses.
- The list endpoint returns users with address counts so the admin can quickly understand profile completeness.
- The detail page keeps profile fields and address records together because administrators usually need context while editing addresses.
- Address edits are saved per address instead of through one large page-level save. That reduces accidental changes and makes the API contract easier to test.
- State management is local React state because the data surface is small. After each mutation, the UI replaces its local user state with the API response.
- The UI uses MUI cards, grids, alerts, and form controls to keep the layout professional without adding unnecessary navigation or visual clutter.

## Notes

- No database is required for this assessment, so data resets when the backend restarts.
- CORS is enabled for local Vite dev servers on `localhost` and `127.0.0.1`.
- Example users and addresses are seeded in `UserRepository`.
