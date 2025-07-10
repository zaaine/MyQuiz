import express from "express"; // Pour installer les types d'Express : npm i --save-dev @types/express -w api 
import { router as apiRouter } from "./routers/index.router.js";

// Créer une app Express
export const app = express();

// Brancher le routeur de l'API
app.use("/api", apiRouter);

// Configure
app.get("/info", (req, res) => {
  const url = req.url;
  const ip = req.ip;
  const headers = req.headers;
  res.json({ url, ip, headers });
});
