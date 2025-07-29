import express from 'express';
import { router } from './routers/index.router.js';

export const app = express();

app.use(express.json()); // Middleware to parse JSON bodies

app.use('/api', router);
