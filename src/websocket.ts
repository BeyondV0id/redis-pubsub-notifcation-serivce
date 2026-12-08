import { WebSocketServer, WebSocket } from 'ws';
import type { IncomingMessage } from 'http';
import { parse } from 'url';

export class WebSocketManager {
  private wss: WebSocketServer;
  // Map to store multiple connections per user
  private userConnections: Map<string, Set<WebSocket>> = new Map();

  constructor(port: number, host = '0.0.0.0') {
    this.wss = new WebSocketServer({ port, host });
    this.setup();
  }

  // TODO: impliment websocket
  private setup() {
    this.wss.on('connection', (ws: WebSocket, req: IncomingMessage) => {
      // Extract userId from query params (e.g., ws://localhost:8080?userId=user_123)
      const query = parse(req.url || '', true).query;
      const userId = query.userId as string;

      if (!userId) {
        console.error(
          'Connection rejected: Missing userId in query parameters'
        );
        ws.close(1008, 'userId is required for connection'); // 1008: Policy Violation
        return;
      }

      this.addConnection(userId, ws);

      ws.send(
        JSON.stringify({
          type: 'system',
          message: 'Connected to notification service successfully',
          userId,
        })
      );

      ws.on('close', () => {
        this.removeConnection(userId, ws);
      });

      ws.on('error', (err) => {
        console.error(`WebSocket error for user ${userId}:`, err);
      });
    });

    console.log(
      `WebSocket server initialized on port ${this.wss.options.port}`
    );
  }

  private addConnection(userId: string, ws: WebSocket) {
    if (!this.userConnections.has(userId)) {
      this.userConnections.set(userId, new Set());
    }
    this.userConnections.get(userId)!.add(ws);
    console.log(
      `[Connect] User: ${userId} | Total Active Sessions: ${this.userConnections.get(userId)!.size}`
    );
  }

  private removeConnection(userId: string, ws: WebSocket) {
    const connections = this.userConnections.get(userId);
    if (connections) {
      connections.delete(ws);
      console.log(
        `[Disconnect] User: ${userId} | Remaining Sessions: ${connections.size}`
      );

      // Clean up the map if the user has no more active connections
      if (connections.size === 0) {
        this.userConnections.delete(userId);
      }
    }
  }

  public sendToUser(userId: string, payload: any) {
    const connections = this.userConnections.get(userId);
    if (connections && connections.size > 0) {
      const message = JSON.stringify(payload);
      let sentCount = 0;

      connections.forEach((ws) => {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(message);
          sentCount++;
        }
      });
      console.log(
        `[Notify] Sent message to user ${userId} across ${sentCount} session(s)`
      );
    } else {
      console.log(`[Notify] Skipped: No active sessions for user ${userId}`);
    }
  }
}
