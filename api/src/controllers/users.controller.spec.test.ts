import assert from "node:assert";
import { describe, it } from "node:test";
import { prisma } from "../models/index";

describe("[GET] /api/users", () => {

  it("should return an array containing the users from the database", async () => {  
    // Arrange
    // - utiliser prisma pour insérer un user en BDD
    const databaseUsers = await prisma.user.createManyAndReturn({ data: [
      { firstname: "Alice", lastname: "Oclock", email: "alice@oclock.io", password: "P4$$word!" },
      { firstname: "Bobby", lastname: "Oclock", email: "bobby@oclock.io", password: "P4$$word!" },
    ] });


    // Act
    // - appel API
    const httpResponse = await fetch("http://localhost:7357/api/users");
    const responseUsers = await httpResponse.json();

    // Assert
    // - s'assurer que le retour de l'API correspond bien à l'utilisateur qu'on a inséré en base avec prisma
    assert.strictEqual(responseUsers.length, 2); // On vérifie que c'est un tableau avec 2 éléments
    assert.strictEqual(responseUsers[0].id, databaseUsers[0].id);
    assert.strictEqual(responseUsers[1].id, databaseUsers[1].id);
    assert.strictEqual(responseUsers[0].email, "alice@oclock.io");
    assert.strictEqual(responseUsers[1].email, "bobby@oclock.io");
  });
});
