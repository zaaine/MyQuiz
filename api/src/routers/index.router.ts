import { Router } from "express";
import { router as usersRouter } from "./users.router.js";
import { router as levelsRouter } from "./levels.router.js";

export const router = Router();

router.use(usersRouter);
router.use(levelsRouter);
