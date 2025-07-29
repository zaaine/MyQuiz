import { Router } from 'express';
import { createLog } from '../controllers/log.controller.js';

export const router = Router();

router.post('/logs', createLog);
