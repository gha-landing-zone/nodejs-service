# Hello World — Node.js / Express

A minimal Express HTTP service used to exercise the shared composite GitHub Action in this organization.

## Endpoints

| Method | Path      | Response                  |
|--------|-----------|---------------------------|
| GET    | `/`       | `Hello, World!`           |
| GET    | `/health` | `{ "status": "ok" }`     |

## Project structure

```
hello_world_node/
├── src/
│   ├── app.js          # Express app (routes only, no listen call)
│   └── index.js        # Entry point — binds to PORT
├── test/
│   └── app.test.js     # Vitest + Supertest unit tests
├── eslint.config.js
├── package.json
└── .github/workflows/
    └── ci.yml          # Calls your shared composite action
```

`app.js` and `index.js` are intentionally kept separate so tests can import the app directly without starting a real server.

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
