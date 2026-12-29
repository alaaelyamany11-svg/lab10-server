# CSE343 Lab 10

Express serves courses from MongoDB and keeps posts and comments in memory.
Use disposable data only. These lab routes do not require authentication.

## Run locally

Run `docker compose up --build` and open http://localhost:5000/api/health.
GET /courses reads MongoDB. The database uses a named volume on the internal
Compose network. Run `docker compose down` to stop both services.

For a standalone image, run `docker build -t lab10-server .` and then
`docker run -p 5000:5000 --env-file .env lab10-server`. Set MONGO_URI to
a MongoDB URL reachable from the container and PORT to 5000 in the local
untracked .env file.

## Test and deploy

Use Node 22, `npm ci`, then `npm test`. Supertest imports app.js without
opening a database connection. The production entry point server.js connects
before listening on all interfaces.

CI checks pushes and pull requests to main, runs Jest and builds the image.
On Railway, connect main, add MongoDB, reference its MONGO_URL as MONGO_URI,
use the injected PORT, generate a public domain and enable Wait for CI.
