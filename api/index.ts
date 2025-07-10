import express from "express"; // Pour installer les types d'Express : npm i --save-dev @types/express -w api 

// Créer une app Express
const app = express();

// Configure
app.get("/", (req, res) => {
  const url = req.url;
  const ip = req.ip;
  const headers = req.headers;
  res.json({ url, ip, headers });
});

// Démarre un serveur
const port = 3000;
app.listen(port, () => {
  console.log(`🚀 Server started at http://localhost:${port}`);
});
