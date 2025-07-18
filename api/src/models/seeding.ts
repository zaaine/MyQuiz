// Échantillonnage (seeding)

import { prisma } from "./index.js";

// Users
await prisma.user.createMany({
  data: [
    { firstname: "Alice", lastname: "Oclock", email: "alice@oclock.io", password: "12345" },
    { firstname: "Bob", lastname: "Oclock", email: "bob@oclock.io", password: "12345" },
  ]
});

// Levels
await prisma.level.createMany({
  data: [
    { name: "Facile" },
    { name: "Moyen" },
    { name: "Difficile" }
  ]
});

console.log(`📊 Échantillonnage effectué avec succès.`);
