import winston from "winston";

const format = winston.format.combine(
  winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss.SSS" }),
  winston.format.json()
);

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL ?? "info",
  format,
  defaultMeta: { service: "uniswapv2-indexer" },
  transports: [new winston.transports.Console()],
});

export function createChild(metadata: Record<string, unknown>): winston.Logger {
  return logger.child(metadata);
}

export type { Logger } from "winston";
