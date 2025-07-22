import { Router } from "express";
import * as usersController from "../controllers/users.controller.js";
import { checkRoles } from "../middlewares/access-control.middleware.js";

export const router = Router();

router.get("/users", checkRoles(["admin"]), usersController.getAllUsers);

