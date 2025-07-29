-- CreateEnum
CREATE TYPE "LogLevel" AS ENUM ('error', 'warn', 'info', 'http', 'verbose', 'debug', 'silly');

-- CreateTable
CREATE TABLE "log" (
    "id" SERIAL NOT NULL,
    "level" "LogLevel" NOT NULL,
    "message" TEXT NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "service" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "method" VARCHAR(20),
    "url" TEXT,
    "status_code" INTEGER,
    "ip" VARCHAR(45),
    "user_agent" TEXT,
    "stack" TEXT,
    "metadata" JSONB,

    CONSTRAINT "log_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "log_level_idx" ON "log"("level");

-- CreateIndex
CREATE INDEX "log_timestamp_idx" ON "log"("timestamp");

-- CreateIndex
CREATE INDEX "log_service_idx" ON "log"("service");
