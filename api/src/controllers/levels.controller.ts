import type { Request, Response } from "express";
import z from "zod";
import { prisma } from "../models/index.js";

export async function getAllLevels(req: Request, res: Response) {
  // Récupérer tous les levels en BDD
    const levels = await prisma.level.findMany();

  // Les renvoyer
  res.json(levels);
}

export async function createLevel(req: Request, res: Response) {
  // Valider le body (NEVER TRUST USER INPUT)
  const createLevelSchema = z.object({
    name: z.string().min(1)
  });
  
  // Si le body ne respect pas, une erreur Zod est levée : le code s'arrête + l'erreur est transmise au global erreur handle pour gestion (400)
  const data = await createLevelSchema.parseAsync(req.body); 

  // Vérifie s'il n'existe pas déjà un level avec le même nom
  const alreadyExistingLevel = await prisma.level.findFirst({ where: { name: data.name } });
  if (alreadyExistingLevel) {
    res.status(409).json({ status: 409, error: `Tag name already taken : ${data.name}` });
    return;
  }

  // Insérer en base de données
  const createdLevel = await prisma.level.create({ data });

  // Réponse au client
  res.json(createdLevel);
}

export async function updateLevel(req: Request, res: Response) {
  res.json({});
}
