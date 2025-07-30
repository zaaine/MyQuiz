import { Router } from 'express';
import { createLog, getLogs } from '../controllers/log.controller.js';

export const router = Router();

router.get('/logs', getLogs);
router.post('/logs', createLog);
