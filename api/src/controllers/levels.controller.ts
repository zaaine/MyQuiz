import type { Request, Response } from "express";
import z from "zod";
import { prisma } from "../models/index.js";

export async function createLevel(req: Request, res: Response) {
  // Valider le body (NEVER TRUST USER INPUT)
  const createLevelSchema = z.object({
    name: z.string().min(1)
  });
  const { data, error } = await createLevelSchema.safeParseAsync(req.body);
  if (error) {
    res.status(400).json({ error: z.prettifyError(error) }); // Réponse au client
    return; // Arrêter la fonction
  }

  // Insérer en base de données
  const createdLevel = await prisma.level.create({ data });

  // Réponse au client
  res.json(createdLevel);
}
