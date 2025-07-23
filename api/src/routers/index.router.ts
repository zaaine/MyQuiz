import { Router } from "express";
import { router as authRouter } from "./auth.router.js";
import { router as levelsRouter } from "./levels.router.js";
import { router as usersRouter } from "./users.router.js";
import { router as tagsRouter } from "./tags.router.js";

export const router = Router();

router.use(authRouter);
router.use(levelsRouter);
router.use(usersRouter);
router.use(tagsRouter);