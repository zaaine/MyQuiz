import express from "express"; // Pour installer les types d'Express : npm i --save-dev @types/express -w api 

// Créer une app Express
export const app = express();

// Configure
app.get("/", (req, res) => {
  const url = req.url;
  const ip = req.ip;
  const headers = req.headers;
  res.json({ url, ip, headers });
});
