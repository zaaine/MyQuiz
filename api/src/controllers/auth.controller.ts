import argon2 from "argon2";
import type { Request, Response } from "express";
import z from "zod";
import { BadRequestError, ConflictError } from "../lib/errors.js";
import { prisma } from "../models/index.js";

export async function registerUser(req: Request, res: Response) {
  // Récupérer le body et le valider avec zod
  const passwordSchema = z.string()
    .min(8, "password should have at least 8 caracters")
    .max(100, "password should have at most 100 caracters")
    .regex(/[a-z]/, "password should contain at least a lowercase caracter")
    .regex(/[A-Z]/, "password should contain at least a uppercase caracter");
  const registerUserBodySchema = z.object({
    firstname: z.string().min(1),
    lastname: z.string().min(1),
    email: z.email(),
    password: passwordSchema, // CNIL recommande plutôt 12 caractères
    confirm: passwordSchema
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
  console.log(hashedPassword);

  // On stock l'utilisateur en BDD
  const user = await prisma.user.create({ data: {
    firstname,
    lastname,
    email,
    password: hashedPassword
  }});

  // Bonus : parfois, on connecte l'utilisateur dès l'inscription, mais ici, dans une approche RESTful, on ne le fera pas

  res.status(201).json({
    firstname: user.firstname,
    lastname: user.lastname,
    email: user.email,
    created_at: user.created_at,
    updated_at: user.updated_at
  });
}
