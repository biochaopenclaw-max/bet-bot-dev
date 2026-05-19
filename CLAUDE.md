# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

`bet-bot-dev` is an early-stage Express.js server intended to power a betting bot. Currently it contains a single entry point (`server.js`) with one health-check route. The `axios` dependency is imported but not yet wired up — external API calls to a betting data source are the expected next addition.

## Stack

- **Runtime:** Node.js
- **Framework:** Express
- **HTTP client:** axios (for outbound betting API calls)
- **No package.json yet** — dependencies are listed as intent only; `npm init` must be run before installing packages or running scripts

## Development setup

Because there is no `package.json` yet, bootstrap the project first:

```bash
npm init -y
npm install express axios
```

Run the server:

```bash
node server.js   # starts on port 3000
```

## Testing

No test infrastructure exists yet. The recommended setup when adding tests:

```bash
npm install --save-dev jest supertest
```

Add to `package.json`:
```json
"scripts": {
  "test": "jest --coverage"
},
"jest": {
  "coverageThreshold": { "global": { "lines": 80, "branches": 80 } }
}
```

Before writing integration tests, `server.js` must export `app` separately from `app.listen()`:

```js
module.exports = app
if (require.main === module) app.listen(3000, () => console.log("Dev server running on port 3000"))
```

## Architecture notes

- **Single entry point:** `server.js` owns the Express app, route registration, and server startup. As the codebase grows, routes and business logic should be extracted into separate modules rather than added inline.
- **axios is imported but unused:** the intended use is outbound calls to a betting data API. When wired up, mock axios in tests rather than hitting live endpoints.
- **Port:** hardcoded to `3000` — move to `process.env.PORT` before adding any environment-specific config.

## Branch conventions

- Development branch: `claude/add-canvas-slides-susa4`
- Main branch: `main`
- Push to the designated feature branch; do not push directly to `main`.
