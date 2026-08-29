# Railway Demo API

A tiny Express API built to illustrate deploying a project on [Railway](https://railway.app).

## Endpoints

- `GET /` — returns a JSON message plus a request counter
- `GET /health` — health check, returns `{ "status": "ok" }`
- `GET /greet/:name` — returns a personalized greeting

## Run locally

```bash
npm install
npm start
```

Then visit `http://localhost:3000`.

## Deploy on Railway

1. Push this folder to a new GitHub repository.
2. In the Railway dashboard, click **New Project → Deploy from GitHub repo**, and pick the repo.
3. Railway detects Node.js automatically, runs `npm install`, then `npm start`.
4. It assigns a `PORT` environment variable at runtime — `index.js` already reads `process.env.PORT`, so no config is needed.
5. Once the deploy finishes, click **Generate Domain** under the service's *Settings → Networking* to get a public URL.

That's it — every future push to the connected branch triggers a new deploy automatically.
