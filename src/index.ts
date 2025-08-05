import dotenv from "dotenv";
import app from "./app";
import { envs } from "./config";
import { connectDB } from "./core/database/mongodb/connection";
import { logger } from "./shared/utils/logger.util";

dotenv.config({});

let server: import("http").Server;

async function bootstrap() {
  try {
    // Database connection with retry
    await connectDB();
    logger.info("🚀 Database connected");

    server = app.listen(envs.port, () => {
      logger.info(`Server running on port ${envs.port}`);
    });
  } catch (error) {
    logger.error("Failed to start server:", error);
    await gracefulShutdown();
  }
}

async function gracefulShutdown() {
  try {
    if (server) server.close();
    logger.info("💤 Server shut down gracefully");
    process.exit(0);
  } catch (error) {
    logger.error("Shutdown error:", error);
    process.exit(1);
  }
}

// Signal handlers
process.on("SIGTERM", gracefulShutdown);
process.on("SIGINT", gracefulShutdown);
process.on("unhandledRejection", (reason) => {
  logger.error("Unhandled Rejection:", reason);
});
process.on("uncaughtException", (error) => {
  logger.error("Uncaught Exception:", error);
  // gracefulShutdown();
});

bootstrap();
