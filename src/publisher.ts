

import { Redis } from "ioredis";

const publisher = new Redis({
    host: "localhost",
    port: 6379,
});

export default publisher;
