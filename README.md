# Redis Pub/Sub Notification Service

![Redis Pub/Sub Notification Service](redis.png)

A real-time notification service built with Node.js, TypeScript, Express, WebSockets, and Redis.

## Architecture
- **Express API**: Handles incoming notification requests.
- **Redis Pub/Sub**: Manages message distribution between service instances.
- **WebSockets**: Delivers real-time updates to connected clients.

Each running app instance subscribes to the shared Redis channel and sends a
notification to the WebSocket connections it owns. This lets the app run as
multiple instances without keeping user connection state in a shared in-memory
map.

## Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [Docker](https://www.docker.com/) (for Redis)

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start Redis:**
   ```bash
   docker-compose up -d
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

## Run multiple instances

The Docker setup builds the app and waits for Redis to pass its health check.
Build and start one instance with:

```bash
docker compose up --build
```

To run three app instances:

```bash
docker compose up --build --scale app=3
```

The app containers expose HTTP on port `3000` and WebSockets on port `8080` to
the Compose network. Put a load balancer in front of both ports when clients
need to connect from outside that network. Keep WebSocket connections sticky
for their lifetime, and route `/notify` requests to any healthy app instance.
Every app instance must use the same Redis deployment. For production, use a
managed or otherwise persistent Redis service and configure `REDIS_URL` on all
instances.

`PORT` and `WS_PORT` can be set per instance. They default to `3000` and
`8080`; `REDIS_URL` defaults to `redis://localhost:6379` for local development.

