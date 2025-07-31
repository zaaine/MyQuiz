import { Router } from 'express';
import { getFile, uploadFile } from '../controllers/upload.controller.js';

export const router = Router();

router.post('/upload', uploadFile);
router.get('/files/:id', getFile);
