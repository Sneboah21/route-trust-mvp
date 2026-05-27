import Fastify from "fastify";
import cors from "@fastify/cors";

const app = Fastify({ logger: true });

async function start() {
  await app.register(cors, { origin: true });

  app.get("/", async () => {
    return { message: "AI layer is running" };
  });

  app.get("/health", async () => {
    return { status: "ok", service: "ai-layer" };
  });

  app.post("/api/ai/parse-preference", async () => {
    return {
      parsed: {
        preferPredictableRoads: true,
        avoidTolls: false,
        allowExtraMinutes: 10
      }
    };
  });

  app.post("/api/ai/explain-route", async () => {
    return {
      summary: "Mock explanation for Phase 1",
      reasons: ["Lower complexity", "Preference aligned"]
    };
  });

  try {
    await app.listen({ port: 5000, host: "0.0.0.0" });
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
}

start();