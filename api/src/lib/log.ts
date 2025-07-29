import { createLogger, format, transports } from 'winston';
import { config } from '../../config.js';

export const logger = createLogger({
  // On définit le niveau de log à afficher par défaut
  // Cela affichera les logs de niveau spécifier par exemple info et plus graves (warn, error)
  level: config.server.logLevel,
  format: format.combine(
    // On ajoute un format de timestamp pour les logs
    format.timestamp(),
    format.json()
  ),
  defaultMeta: {
    service: 'api-qcm',
  },
  // On va définir les transports, c'est-à-dire où les logs vont être envoyés
  transports: [
    new transports.Console({
      format: format.combine(
        // On affiche les logs dans la console avec un format lisible
        format.prettyPrint()
      )
    }),
    new transports.File({
      level: 'error', // On peut spécifier un niveau différent pour les fichiers
      // Je souhaite afficher la date dans le nom du fichier
      filename: 'error.log', // Nom du fichier de log
    }),
    new transports.File({
      level: 'http',
      filename: 'combined.log',
    }),
    new transports.Http({
      level: 'http',
      host: 'localhost',
      port: 3030,
      path: '/api/logs'
    })
  ]
});
