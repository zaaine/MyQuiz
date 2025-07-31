import { Router } from "express";
import { getFile, uploadFile } from "../controllers/files.controller.js";
import { checkRoles } from "../middlewares/access-control.middleware.js";

export const router = Router();

router.post('/upload', checkRoles(['admin', 'author']), uploadFile);
router.get('/files/:id', checkRoles(['admin', 'author', 'member']), getFile);
