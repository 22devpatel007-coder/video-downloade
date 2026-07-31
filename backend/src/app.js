import Fastify from "fastify";
import cors from "@fastify/cors";
import rateLimit from "@fastify/rate-limit";

import { env } from "./config/env.js";
import { appConfig } from "./config/appConfig.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { healthRoutes } from "./routes/healthRoutes.js";
import { platformRoutes } from "./routes/platformRoutes.js";
import { mediaRoutes } from "./routes/mediaRoutes.js";
import { downloadRoutes } from "./routes/downloadRoutes.js";

export function buildApp() {
  const app = Fastify({
    logger: {
      level: env.NODE_ENV === "production" ? "info" : "debug",
      transport:
        env.NODE_ENV === "production" ? undefined : { target: "pino-pretty" },
    },
  });

  app.register(cors, {
    origin: env.CORS_ORIGIN,
  });

  app.register(rateLimit, {
    max: env.RATE_LIMIT_MAX,
    timeWindow: env.RATE_LIMIT_WINDOW,
  });

  app.register(healthRoutes, { prefix: appConfig.apiPrefix });
  app.register(platformRoutes, { prefix: appConfig.apiPrefix });
  app.register(mediaRoutes, { prefix: appConfig.apiPrefix });
  app.register(downloadRoutes, { prefix: appConfig.apiPrefix });
  app.setErrorHandler(errorHandler);

  return app;
}
