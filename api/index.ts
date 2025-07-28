import { config } from "./config.js"; // Etrange : en TS avec la config de base, on importe en `.js` même si les fichiers sont en TS
import { app } from "./src/app.js";
import { logger } from "./src/lib/log.js";

// Démarre un serveur
const port = config.server.port;
app.listen(port, () => {
  logger.info(`🚀 Server started at http://localhost:${port}`);
});
