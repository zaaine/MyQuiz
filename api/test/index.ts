import axios from "axios";
import { prisma } from "../src/models/index.js";
import { generateAuthenticationTokens } from "../src/lib/tokens.js";
import { User } from "@prisma/client";

export async function getAxiosRequester(user?: User) {
  const apiBaseUrl = `http://localhost:7357/api`;
  const authenticatedUser = user || await prisma.user.create({ data: {
    firstname: "Authed user",
    lastname: "Authed user",
    email: "authed@oclock.io",
    password: "P4ssword!",
    role: "admin"
  } });
  
  const { accessToken } = generateAuthenticationTokens(authenticatedUser);
  
  const httpRequester = axios.create({
    baseURL: apiBaseUrl,
    headers: { "Authorization": `Bearer ${accessToken.token}` }
  });

  return httpRequester;
}  

