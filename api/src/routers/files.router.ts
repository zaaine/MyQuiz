import { Router } from "express";
import { getFile, uploadFile } from "../controllers/files.controller.js";

export const router = Router();

router.get('/files/:id', getFile);
router.post('/upload', uploadFile);
