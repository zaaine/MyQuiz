import { Router } from 'express';
import { uploadFile } from '../controllers/upload.controller.js';

export const router = Router();

router.post('/upload', uploadFile)
