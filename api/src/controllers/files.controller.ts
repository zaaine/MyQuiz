import { Request, Response } from 'express';
import { request } from 'undici';

type FileData = {
  id: number,
  size: number,
  newFilename: string,
  originalFilename: string,
  mimetype: string,
  createdAt: string,
  updatedAt: string
}

export async function uploadFile(req: Request, res: Response) {
  // Utilisation d'undici.request pour transférer la requête
  const { statusCode, headers, body } = await request('http://localhost:3015/api/upload', {
    method: 'POST',
    headers: {
      ...req.headers,
    },
    body: req,
  });

  const bodyStream = (await body.json()) as FileData[];
  const dataToSend = bodyStream.map(file => ({
    ...file,
    url: `/api/files/${file.id}`,
  }));

  res.status(statusCode).set(headers).json(dataToSend);
}

export async function getFile(req: Request, res: Response) {
  const { id } = req.params;
  const { statusCode, headers, body } = await request(`http://localhost:3015/api/files/${id}`, {
    method: 'GET',
    query: req.query,
    headers: {
      ...req.headers,
    },
  });

  res.status(statusCode).set(headers);

  body.pipe(res);
}
