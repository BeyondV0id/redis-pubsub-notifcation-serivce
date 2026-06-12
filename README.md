# Redis Pub/Sub Notification Service

![Redis Pub/Sub Notification Service](redis.png)

A real-time notification service built with Node.js, TypeScript, Express, WebSockets, and Redis.

## Architecture
- **Express API**: Handles incoming notification requests.
- **Redis Pub/Sub**: Manages message distribution between service instances.
- **WebSockets**: Delivers real-time updates to connected clients.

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

