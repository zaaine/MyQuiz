import path from "node:path";

import { Router } from "express";
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from 'swagger-ui-express';

import { router as authRouter } from "./auth.router.js";
import { router as levelsRouter } from "./levels.router.js";
import { router as usersRouter } from "./users.router.js";
import { router as tagsRouter } from "./tags.router.js";
import { router as filesRouter } from "./files.router.js";

export const router = Router();

router.use(authRouter);
router.use(levelsRouter);
router.use(usersRouter);
router.use(tagsRouter);
router.use(filesRouter);

// Documentation swagger
const spec = swaggerJsdoc({
  definition: {
    info: {
      title: 'Oquiz',
      version: '1.0.0',
    },
    basePath: "/api"
  },
  apis: [path.join(import.meta.dirname, '*.router.ts')]
});
router.use('/docs', swaggerUi.serve, swaggerUi.setup(spec));
