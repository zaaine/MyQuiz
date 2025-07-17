import assert from "node:assert";
import { describe, it } from "node:test";

describe("[GET] /api/users", () => {

  it("should return an array containing the users from the database", async () => {  
    // Arrange
    // - utiliser prisma pour insérer un user en BDD

    // Act
    // - appel API

    // Assert
    // - s'assurer que le retour de l'API correspond bien à l'utilisateur qu'on a inséré en base avec prisma
    assert.ok(true);
  });
});
