@AGENTS.md

## REST principles (mandatory for every endpoint)

- Model resources, not actions: plural nouns in URLs (`/posts`, `/posts/:id/comments`), no verbs in paths.
- Use HTTP methods by their semantics: `GET` (safe, idempotent, no side effects), `POST` (create), `PUT` (full replace, idempotent), `PATCH` (partial update), `DELETE` (idempotent).
- Return correct status codes: `200` OK, `201` Created (with a `Location` header), `204` No Content (e.g. DELETE), `400` malformed/invalid input, `401`/`403` auth, `404` missing resource, `409` conflict, `422` semantic validation errors, `5xx` only for server faults. Never return `200` with an error body.
- Stateless: no server-side session state; each request carries all it needs.
- Consistent JSON representations and a single error format across the API; honor content negotiation (`Accept`/`Content-Type`).
- Collections must support pagination, filtering and sorting through query parameters, never the path.
- Version the API explicitly (e.g. URI prefix `/v1`) before changing a contract.
- Validate all input at the boundary (Standard Schema pipes, see above).

## Project conventions (ESM-only)

- Relative imports must end in `.js`; `__dirname` doesn't exist (use `import.meta.dirname`).
- Mocks are `vi.fn()`, not `jest.fn()`.
- Validation is intended via Standard Schema (`StandardSchemaValidationPipe`, e.g. Zod) rather than class-validator.
- Telemetry via NestJS Observe is inactive until `OBSERVE_APP_KEY` is set in `.env` (`npx @nestjs/observe link`; never write the keys yourself).
