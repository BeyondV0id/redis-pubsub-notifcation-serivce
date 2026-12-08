
import { Redis } from "ioredis";

const subscriber = new Redis(process.env.REDIS_URL ?? "redis://localhost:6379", {
    // Pub/Sub subscriptions reconnect automatically; queued commands are not useful here.
    maxRetriesPerRequest: null,
});

export default subscriber;
