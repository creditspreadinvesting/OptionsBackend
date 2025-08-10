// src/config/index.ts

import { PrismaClient } from "@prisma/client";

// Create a single PrismaClient instance for your app
const prisma = new PrismaClient();

// Optional: Log every query in development for debugging
if (process.env.NODE_ENV !== "production") {
  prisma.$on("query", (e) => {
    console.log(`Query: ${e.query}`)
  });
}

export default prisma;
