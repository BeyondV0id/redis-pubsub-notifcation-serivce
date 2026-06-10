# Redis Pub/Sub Notification Service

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

## Testing with Postman

### 1. Connect to WebSockets
- **Type**: WebSocket Request
- **URL**: `ws://localhost:8080`
- Click **Connect**.

### 2. Trigger a Notification
- **Method**: `POST`
- **URL**: `http://localhost:3000/notify`
- **Body** (JSON):
  ```json
  {
    "userId": "user_1",
    "title": "Hello World",
    "message": "This is a real-time notification!"
  }
  ```

## Project Structure
- `src/index.ts`: Main entry point (Express & WebSocket setup).
- `src/publisher.ts`: Redis publisher client.
- `src/subscriber.ts`: Redis subscriber client.
- `src/types/`: TypeScript definitions.
