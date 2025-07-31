import { Request, Response } from "express";
import formidable from "formidable";
import path from "node:path";
import crypto from "node:crypto";
import { prisma } from "../models/index.js";
import z from "zod";
import { existsSync } from "node:fs";
import sharp from "sharp";

const idParamsSchema = z.object({
  id: z.coerce.number().positive().int(),
});

const uploadDir = path.join(import.meta.dirname, '../../uploads');

export async function uploadFile(req: Request, res: Response) {
  const form = formidable({
    uploadDir,
    createDirsFromUploads: true,
    keepExtensions: true,
    // SI on souhaite customiser le nom du fichier / le rangement du fichier
    filename(name, ext, part, form) {
      const currentDate = new Date();
      // Generate a unique filename based on the current date and original name
      const newName = crypto.randomBytes(16).toString("hex");
      return `${currentDate.getFullYear()}/${currentDate.getMonth() + 1}/${currentDate.getDate()}/${newName}${ext}`;
    },
  });
  const [fields, files] = await form.parse(req);

  // files est un objet avec des propriétés contenant des tableaux de fichiers uploadés
  // ex: { file: [{...}], image: [{...}] }

  // A manipuler, cela peut être contraignant car on doit savoir quelle propriété est utilisée pour l'upload
  // Moi je ne souhaite que récupérer les tableaux de fichiers uploadés
  // je souhaite passer de { file: [{...}], image: [{...}] } à un tableau de fichiers [{...}, {...}]

  // 1ère transformation : Object.entries(files) 
  // { file: [{...}], image: [{...}] } => [['file', [{...}]], ['image', [{...}]]]
  const filesToSave = Object.entries(files)
    // 2ème transformation : on récupère les valeurs de chaque entrée
    // [['file', [{...}]], ['image', [{...}]]] => [[{...}], [{...}]]
    .map(([key, files]) => files || [])
    // 3ème transformation : on a un tableau de tableaux, on veut un tableau à plat
    // [[{...}], [{...}]] => [{...}, {...}]
    .flat();

  const filesCreated = await prisma.file.createManyAndReturn({
    data: filesToSave.map(file => ({
      size: file.size,
      newFilename: file.newFilename,
      originalFilename: file.originalFilename || '',
      mimetype: file.mimetype || '',
    }))
  });

  res.json(filesCreated);
}

const queryParamsGetFileSchema = z.object({
  resize: z.string().regex(/^\d+(x\d+)?$/).transform((value) => {
    const [width, height] = value.split('x').map(Number);
    return { width, height };
  }).optional(),
  quality: z.coerce.number().min(1).max(100).optional(),
  rotate: z.coerce.number().int().max(360).min(-360).optional(),
  blur: z.coerce.number().int().min(0).optional(),
  format: z.enum(['webp', 'jpg', 'png', 'jpeg']).optional(),
  negate: z.enum(['true', 'false']).transform(v => v === 'true').optional(),
  tint: z.string().regex(/^#[0-9A-Fa-f]{3,6}$/).optional(),
  crop: z.string().regex(/^\d+,\d+,\d+,\d+$/).transform(v => {
    const [left, top, width, height] = v.split(',').map(Number)
    return {
      left,
      top,
      width,
      height
    }
  }).optional(),
});

export async function getFile(req: Request, res: Response) {
  const { id } = idParamsSchema.parse(req.params);
  const queryParams = queryParamsGetFileSchema.parse(req.query);

  const file = await prisma.file.findUnique({
    where: { id },
  });

  if(!file) {
    // @TODO: gérer les erreurs de manière plus propre
    // On pourrait le remplacer par les erreurs custom fait dans la partie `api` de l'application
    // avec le handler d'erreurs global
    res.status(404).json({ error: 'File not found' });
    return;
  }

  // Vérifier si le fichier existe sur le disque
  const filePath = path.join(uploadDir, file.newFilename);
  if (!existsSync(filePath)) {
    res.status(404).json({ error: 'File not found on disk' });
    return;
  }

  // Si le fichier n'est pas une image
  // Ou si aucune transformation n'est demandée (queryParams vide)
  // On le renvoie tel quel
  if(!file.mimetype.startsWith('image/') || Object.keys(queryParams).length === 0) {
    res.sendFile(filePath);
    return;
  }

  const image = sharp(filePath);

  if(queryParams.resize) {
    image.resize(queryParams.resize.width, queryParams.resize.height);
  }

  if(queryParams.quality) {
    const format = file.mimetype.split('/')[1]
    image.toFormat(format as keyof sharp.FormatEnum, { quality: queryParams.quality });
  }

  if(queryParams.rotate) {
    image.rotate(queryParams.rotate);
  }

  if(queryParams.blur) {
    image.blur(queryParams.blur);
  }

  if(queryParams.format) {
    image.toFormat(queryParams.format);
  }

  if(queryParams.negate) {
    image.negate();
  }

  if(queryParams.tint) {
    image.tint(queryParams.tint);
  }

  if(queryParams.crop) {
    image.extract(queryParams.crop);
  }

  const buffer = await image.toBuffer();

  res.setHeader('Content-Type', queryParams.format ? `image/${queryParams.format}` : file.mimetype);
  res.setHeader('Content-Length', buffer.length.toString());

  res.send(buffer);
}
