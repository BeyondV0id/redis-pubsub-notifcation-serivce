import express from 'express';
import type { Request, Response } from "express";

import publisher from './publisher.js';
import subscriber from './subscriber.js';
import { WebSocketManager } from './websocket.js';
import type { Notification } from './types/notification.js';

const app = express();
app.use(express.json());

// Initialize WebSocket Manager to track users
const wsManager = new WebSocketManager(Number(process.env.WS_PORT ?? 8080));

// Redis Subscriber Setup
subscriber.subscribe("notifications", (err) => {
  if (err) {
    console.error("Failed to subscribe to Redis channel:", err);
    return;
  }
  console.log("Subscribed to Redis 'notifications' channel");
});

// Handle incoming messages from Redis
subscriber.on("message", (channel: string, message: string) => {
  try {
    const notification: Notification = JSON.parse(message);
    
    // Targeted routing based on userId
    if (notification.userId) {
      wsManager.sendToUser(notification.userId, notification);
    } else {
      console.warn("Received notification missing a userId, discarding:", notification);
    }
  } catch (error) {
    console.error("Failed to parse incoming Redis message:", error, "Message:", message);
  }
});

// HTTP Endpoint to trigger notifications
app.post("/notify", async (req: Request, res: Response) => {
  try {
    const notification: Notification = req.body;

    if (!notification.userId || !notification.message) {
      return res.status(400).json({ 
        success: false, 
        error: "userId and message are required fields" 
      });
    }

    // Publish the targeted notification to the Redis channel
    await publisher.publish(
      "notifications",
      JSON.stringify(notification)
    );

    return res.status(200).json({
      success: true,
      status: "published",
      notification,
    });
  } catch (error) {
    console.error("Error publishing notification:", error);
    return res.status(500).json({ 
      success: false, 
      error: "Internal server error" 
    });
  }
});

const PORT = Number(process.env.PORT ?? 3000);
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Express HTTP server running on port ${PORT}`);
});
