import { Request, Response } from "express";
import formidable from "formidable";
import path from "node:path";
import crypto from "node:crypto";

export async function uploadFile(req: Request, res: Response) {
  const uploadDir = path.join(import.meta.dirname, '../../uploads');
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

  res.json({
    fields,
    files,
    message: "File uploaded successfully"
  });
}
