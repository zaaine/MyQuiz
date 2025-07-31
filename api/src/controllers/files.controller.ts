import { Request, Response } from "express";
import undici from "undici";
import { HttpClientError } from "../lib/errors.js";
import { parseIdFromParams } from "./utils.js";

export async function uploadFile(req: Request, res: Response) {
  const response = await undici.request('http://localhost:3015/api/upload', {
    method: 'POST',
    headers: {
      ...req.headers,
    },
    body: req,
  });

  // Si on souhaite gérer les erreurs HTTP avec notre middleware d'erreur on peut lever une exception
  if(response.statusCode >= 400) {
    throw new HttpClientError(`Error uploading file: ${response.statusCode}`, {
      status: response.statusCode,
    });
  }

  const data = await response.body.json();

  res.status(response.statusCode).send(data);
}

export async function getFile(req: Request, res: Response) {
  const id = await parseIdFromParams(req.params.id);

  const response = await undici.request(`http://localhost:3015/api/files/${id}`, {
    method: 'GET',
    query: req.query,
    headers: {
      ...req.headers,
    },
  });

  // Si on souhaite gérer les erreurs HTTP avec notre middleware d'erreur on peut lever une exception
  if(response.statusCode >= 400) {
    throw new HttpClientError(`Error fetching file: ${response.statusCode}`, {
      status: response.statusCode,
    });
  }

  res.status(response.statusCode);
  res.set(response.headers);

  response.body.pipe(res);
}
