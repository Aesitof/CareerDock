# API contract

The contract is written as an OpenAPI (Swagger) file: **[openapi.yaml](openapi.yaml)**. It is the single source of truth. If the API changes, change that file in the same pull request.

## How to view it as a nice page
- **Online (no install):** open https://editor.swagger.io, delete the sample, and paste the contents of `openapi.yaml`.
- **In VS Code:** install the "Swagger Viewer" or "OpenAPI (Swagger) Editor" extension, open `openapi.yaml`, and use its preview.

## Conventions
- Base URL (local): `http://localhost:3000`, all routes start with `/api`
- JSON only, field names in `camelCase`
- Dates are `YYYY-MM-DD`, times are `HH:MM`
- **Auth:** register or log in to get a token, then send `Authorization: Bearer <token>` on every other request. Each user only sees their own data.
- Errors look like `{ "error": "message" }`, with `400` (bad input), `401` (not logged in), `404` (not found), `409` (duplicate), `500` (server error)
- Fixed value lists: status = Applied | Interview | Offer | Rejected, interview type = Phone screen | HR | Technical | Final | Other, outcome = Pending | Passed | Failed

## Endpoints at a glance
| Method + URL | Purpose |
|---|---|
| POST /api/auth/register | create an account (returns token + user) |
| POST /api/auth/login | log in (returns token + user) |
| GET /api/auth/me | the logged-in user |
| GET /api/applications | list (query: search, status, skillId, sort) |
| POST /api/applications | create |
| GET /api/applications/:id | one application with interviews |
| PUT /api/applications/:id | edit (also changes status) |
| DELETE /api/applications/:id | delete |
| GET /api/applications/:id/interviews | list interviews of one application |
| POST /api/applications/:id/interviews | add interview |
| PUT /api/interviews/:id | edit interview |
| DELETE /api/interviews/:id | delete interview |
| GET /api/skills | list skills |
| POST /api/skills | add skill |
| DELETE /api/skills/:id | delete skill |
| GET /api/dashboard | counts, upcoming interviews, follow-ups due, top skills |
| GET /api/health | health check |
