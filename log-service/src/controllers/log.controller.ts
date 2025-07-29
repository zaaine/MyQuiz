import { Request, Response } from "express";
import z from "zod";
import { prisma } from "../models/index.js";

const insertLogSchema = z.looseObject({
  level: z.enum(['error','warn','info','http','verbose','debug','silly']),
  message: z.string(),
  timestamp: z.coerce.date(),
  service: z.string(),
  method: z.string().max(20).optional(),
  url: z.string().optional(),
  status_code: z.number().int().optional(),
  ip: z.string().max(45).optional(),
  user_agent: z.string().optional(),
  stack: z.string().optional(),
});

export function helloWorld(req: Request, res: Response) {
  res.send('Hello, World!');
}

export async function createLog(req: Request, res: Response) {
  const {
    level,
    message,
    timestamp,
    service,
    method,
    url,
    status_code,
    ip,
    user_agent,
    stack,
    ...rest
  } = insertLogSchema.parse(req.body);

  console.log('Received log data:', req.body);

  // Je m'assure que les données récupérées en plus soit simplement du JSON
  const metadata = JSON.parse(JSON.stringify(rest));

  const logCreated = await prisma.log.create({
    data: {
      level,
      message,
      timestamp,
      service,
      method,
      url,
      status_code,
      ip,
      user_agent,
      stack,
      metadata
    }
  })

  res.status(201).json(logCreated);
}
