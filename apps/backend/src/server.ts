import Fastify from "fastify";
import cors from "@fastify/cors";
import { getAiHealth } from "./lib/ai-client";
import { prisma } from "./lib/prisma";

const app = Fastify({ logger: true });

async function start() {
  await app.register(cors, { origin: true });

  app.get("/", async () => {
    return { message: "Backend is running" };
  });

  app.get("/health", async () => {
    return { status: "ok", service: "backend" };
  });

  app.get("/api/ai/health", async () => {
    const ai = await getAiHealth();
    return { backend: "ok", ai };
  });

  app.get("/api/db/health", async () => {
  const usersCount = await prisma.user.count();
    return {
      status: "ok",
      database: "connected",
      usersCount
    };
  });

  app.get("/api/routes/plan", async () => {
    return { message: "Phase 2 will add real route planning" };
  });

  try {
    await app.listen({ port: 4000, host: "0.0.0.0" });
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
}

start();