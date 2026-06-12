
import { Redis } from "ioredis";

const subscriber = new Redis({
    host: "localhost",
    port: 6379,
});

export default subscriber;
