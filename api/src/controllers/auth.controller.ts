import argon2 from "argon2";
import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import z from "zod";
import { BadRequestError, ConflictError, UnauthorizedError } from "../lib/errors.js";
import { prisma } from "../models/index.js";

export async function registerUser(req: Request, res: Response) {
  // Récupérer le body et le valider avec zod
  const registerUserBodySchema = z.object({
    firstname: z.string().min(1),
    lastname: z.string().min(1),
    email: z.email(),
    password: z.string()
      .min(8, "password should have at least 8 caracters") // CNIL recommande plutôt 12 caractères
      .max(100, "password should have at most 100 caracters")
      .regex(/[a-z]/, "password should contain at least a lowercase caracter")
      .regex(/[A-Z]/, "password should contain at least a uppercase caracter"),
    confirm: z.string()
  });
  const { firstname, lastname, email, password, confirm } = await registerUserBodySchema.parseAsync(req.body);

  // Vérifier que le mot de passe et sa confirmation correspondent
  if (password !== confirm) {
    throw new BadRequestError("Password and confirmation do not match");
  }

  // Vérifier que l'email n'est pas déjà pris
  const alreadyExistingUser = await prisma.user.findFirst({ where: { email }});
  if (alreadyExistingUser) {
    throw new ConflictError("Email already taken");
  }

  // Hasher le mot de passe (argon2id (NPM) > scrypt (Node.js) > bcrypt (NPM)) (recommandations : OWASP)
  const hashedPassword = await argon2.hash(password);

  // On stock l'utilisateur en BDD
  const user = await prisma.user.create({ data: {
    firstname,
    lastname,
    email,
    password: hashedPassword
  }});

  // Note : parfois à ce stade, on connecte l'utilisateur dès l'inscription. Mais ici, dans une approche RESTful, on ne le fera pas.

  res.status(201).json({
    id: user.id,
    firstname: user.firstname,
    lastname: user.lastname,
    email: user.email,
    created_at: user.created_at,
    updated_at: user.updated_at
  });
}

export async function loginUser(req: Request, res: Response) {
  // Récupérer et parser le body si possible avec Zod (pour s'assurer des types que l'on manipule)
  const loginUserBodySchema = z.object({
    email: z.email(),
    password: z.string()
  });
  const { email, password } = await loginUserBodySchema.parseAsync(req.body);

  // Récupérer le user dans la BDD (si pas de user -> 401 Unauthorized)
  const user = await prisma.user.findFirst({ where: { email } });
  if (! user) {
    throw new UnauthorizedError("Email and password do not match");
  }

  // Comparer le mot de passe fourni avec le hash (si pas de match -> 401 Unauthorized)
  const isMatching = await argon2.verify(user.password, password);
  if (! isMatching) {
    throw new UnauthorizedError("Email and password do not match");
  }

  // Gérer un token JWT (avec un payload)
  // - userId
  // - vérifier si par défaut on a la date d'expiration dans le payload
  const payload = {
    userId: user.id
  };
  const accessToken = jwt.sign(payload, "mon-super-jwt-secret", { expiresIn: "1h" }); // TODO: déplacer dans une variable d'environnement

  // Accrocher le JWT dans le header Set-Cookie
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    maxAge: 60 * 60 * 1000, // 1h
    secure: false // HTTP
  });

  // Répondre au client, on place également le JWT dans la réponse
  res.json({
    token: accessToken,
    type: "Bearer", // Convention, on informe le client qu'il s'agit d'un "Bearer token" (jeton à "posséder")
    expiresInMS: 60 * 60 * 1000
  });
}
