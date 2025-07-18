import type { Request, Response } from "express";
import z from "zod";
import { prisma } from "../models/index.js";

export async function getAllLevels(req: Request, res: Response) {
  try {
    // Récupérer tous les levels en BDD
    const levels = await prisma.level.findMany();
  
    // Les renvoyer
    res.json(levels);
  } catch (error) {
    // Si la BDD plante : 500
    console.error(error);
    res.status(500).json({ status: 500, error: "Unexpected server error" });
  }
}

export async function createLevel(req: Request, res: Response) {
  try {

    // Valider le body (NEVER TRUST USER INPUT)
    const createLevelSchema = z.object({
      name: z.string().min(1)
    });
    const { data, error } = await createLevelSchema.safeParseAsync(req.body);
    if (error) {
      res.status(400).json({ status: 400, error: z.prettifyError(error) }); // Réponse au client
      return; // Arrêter la fonction
    }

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

  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 500, error: "Unexpected server error" });
  }
}
