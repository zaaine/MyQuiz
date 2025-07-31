import { Request, Response } from "express";
import formidable from "formidable";
import path from "node:path";
import crypto from "node:crypto";
import { prisma } from "../models/index.js";
import z from "zod";
import sharp, { strategy } from "sharp";
import { createReadStream } from "node:fs";

const uploadDir = path.join(import.meta.dirname, '../../uploads');

export async function uploadFile(req: Request, res: Response) {
  const form = formidable({
    multiples: true,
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
  const [, files] = await form.parse(req);

  const filesToSave = Object.entries(files).reduce((acc, [key, value]) => {
    if(value) {
      return [...acc, ...value];
    }
    return acc;
  }, [] as formidable.File[]);

  const createdFiles = await prisma.file.createManyAndReturn({
    data: filesToSave.map((file) => ({
      size: file.size,
      newFilename: file.newFilename,
      originalFilename: file.originalFilename || '',
      mimetype: file.mimetype || '',
    }))
  });

  console.log(createdFiles)

  res.json(createdFiles);
}

const fileQueryParams = z.object({
  // resize=240x500
  resize: z.string().regex(/^\d+x\d+$/).optional(),
  // rotate=90
  rotate: z.coerce.number().optional(),
  // extract=100,100,200,200
  extract: z.string().regex(/^\d+,\d+,\d+,\d+$/).optional(),
  // blur=10
  blur: z.coerce.number().optional(),
  // grayscale=on
  grayscale: z.enum(['on', 'off']).optional(),
  // quality=80
  quality: z.coerce.number().optional(),
  // format=webp
  format: z.enum(['webp', 'jpg', 'png', 'jpeg']).optional(),
  // negate=on
  negate: z.enum(['on', 'off']).optional(),
  // tint=#F0F
  tint: z.string().optional(),
});

export async function getFile(req: Request, res: Response) {
  const { id } = req.params;
  const { resize, rotate, extract, blur, grayscale, quality, format, negate, tint } = fileQueryParams.parse(req.query);
  const file = await prisma.file.findUnique({
    where: { id: Number(id) },
  });
  if (!file) {
    return res.status(404).json({ error: "File not found" });
  }

  const sharpInstance = sharp(path.join(uploadDir, file.newFilename));

  if (resize) {
    const [width, height] = resize.split('x').map(Number);
    sharpInstance.resize(width, height);
  }

  if (rotate) {
    sharpInstance.rotate(rotate);
  }

  if (extract) {
    const [left, top, width, height] = extract.split(',').map(Number);
    sharpInstance.extract({ left, top, width, height });
  }

  if (blur) {
    sharpInstance.blur(blur);
  }

  if (grayscale) {
    sharpInstance.grayscale(grayscale === 'on');
  }

  if (quality) {
    sharpInstance.jpeg({ quality: quality });
  }

  if (format) {
    sharpInstance.toFormat(format);
  }

  if (negate) {
    sharpInstance.negate(negate === 'on');
  }

  if (tint) {
    sharpInstance.tint(tint);
  }
  const buffer = await sharpInstance.toBuffer();

  res.status(200);
  res.setHeader("Content-Type", format ? `image/${format}` : file.mimetype);
  res.setHeader("Content-Length", buffer.length.toString());
  res.send(buffer);
}
