# Node.js Service

A minimal Express HTTP service used to exercise the shared composite GitHub Action in this organization.

## Endpoints

| Method | Path      | Response                  |
|--------|-----------|---------------------------|
| GET    | `/`       | `Hello, World!`           |
| GET    | `/health` | `{ "status": "ok" }`     |

## Running locally

```bash
npm install
npm start              # listens on :3000 by default
PORT=8080 npm start
```

## Tests & linting

```bash
npm test               # vitest run (3 tests)
npm run lint           # eslint src test
```
