import axios from "axios";
import { generateAuthenticationTokens } from "../src/lib/tokens.js";
import { User } from "../src/models/generated/client/index.js";


// API BASE URL pour les tests
export const apiBaseUrl = `http://localhost:7357/api`;

// Utilitaire pour faire des appels API en tant que "admin"
// Authentification stateless ici : l'utilisateur n'est pas présent en base de données
export const authedRequester = buildAuthedRequester(buildFakeUser());

// Utilitaire pour faire des appels API en tant que "l'user passer en argument"
// Authentification stateless ou stateful au choix, selon si l'utilisateur fourni en argument est également ajouté à la BDD ou non 
export function buildAuthedRequester(user: User) {
  const { accessToken } = generateAuthenticationTokens(user);
  return axios.create({
    baseURL: apiBaseUrl, // pour ne pas avoir besoin de préfixer par `http://localhost:7357/api`
    headers: { "Authorization": `Bearer ${accessToken.token}` }, // pour authentifier les requêtes
    validateStatus: () => true // pour que axios ne lève pas d'exception lors le status renvoyé est 4XX ou 5XX
  });
}

// Utilitaire pour fabriquer un faux utilisateur
export function buildFakeUser(user?: Partial<User>): User {
  return {
    id: 1000000,
    firstname: "firstname",
    lastname: "lastname",
    email: `user${Math.random()}${Date.now()}@oclock.io`,
    password: "P4$$w0rd",
    role: "admin",
    created_at: new Date(),
    updated_at: new Date(),
    ...user
  };
};
