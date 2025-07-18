import cors from "cors";
import express, { Request, Response } from "express"; // Pour installer les types d'Express : npm i --save-dev @types/express -w api 
import { router as apiRouter } from "./routers/index.router.js";
import { config } from "../config.js";
import { globalErrorHandler } from "./middlewares/global-error-handler.js";
import { NotFoundError } from "./lib/errors.js";

// Créer une app Express
export const app = express();

// Autoriser les requêtes cross-origin
app.use(cors({ origin: config.server.allowedOrigins }));

// Body parser pour récupérer les body "application/json" dans req.body
app.use(express.json());

// Brancher le routeur de l'API
app.use("/api", apiRouter);

// Configure
app.get("/info", (req, res) => {
  const url = req.url;
  const ip = req.ip;
  const headers = req.headers;
  res.json({ url, ip, headers });
});

// Not found Middleware
app.use(() => {
  throw new NotFoundError("Resource not found");
});

// Global error middleware
app.use(globalErrorHandler);
