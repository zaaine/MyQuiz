import { config } from "./config.js"; // Etrange : en TS avec la config de base, on importe en `.js` même si les fichiers sont en TS
import { app } from "./src/app.js";

// Démarre un serveur
const port = config.server.port;
app.listen(port, () => {
  console.log(`🚀 Server started at http://localhost:${port}`);
});
