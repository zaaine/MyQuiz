import { Router } from "express";
import * as levelsController from "../controllers/levels.controller.js";

export const router = Router();

router.get("/levels", levelsController.getAllLevels);
router.post("/levels", levelsController.createLevel);
router.patch("/levels/:id", levelsController.updateLevel);