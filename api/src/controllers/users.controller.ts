import type { Request, Response } from "express";
import { prisma } from "../models/index.js";

export async function getAllUsers(req: Request, res: Response) {
  // Query param : ?limit=5
  const limit = parseNumberParam(req.query.limit);

  if (!limit) {
    const users = await prisma.user.findMany({
      omit: { password: true },
    });
    res.json(users);
  } else {
    const users = await prisma.user.findMany({
      omit: { password: true },
      take: limit
    });
    res.json(users);
  }

}

function parseNumberParam(param: unknown) {
  if (typeof param === "string") {
    const nb = Number.parseInt(param);
    if (isNaN(nb)) { return null; }

    return nb;
  }

  return null;
}
