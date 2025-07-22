import { Router } from "express";
import * as authController from "../controllers/auth.controller.js";

export const router = Router();

router.post("/auth/register", authController.registerUser);
router.post("/auth/login", authController.loginUser);
router.post("/auth/logout", authController.logoutUser);
router.post("/auth/refresh", authController.refreshAccessToken);
router.get("/auth/me", authController.getAuthenticatedUser);
