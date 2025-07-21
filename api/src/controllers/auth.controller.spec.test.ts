import assert from "node:assert";
import { prisma } from "../models/index.js";
import { describe, it } from "node:test";

describe("[POST] /auth/register", () => {
  // ARRANGE
  const USER = {
    firstname: "John",
    lastname: "Doe",
    email: "john@doe.io",
    password: "Password123!",
    confirm: "Password123!"
  };

  it("should register a new user in the database", async () => {
    // Act
    await fetch("http://localhost:7357/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(USER)
    });

    // Assert (état de la BDD)
    const dbUser = await prisma.user.findFirstOrThrow({ where: { email: USER.email }});
    assert.ok(dbUser.id);
    assert.strictEqual(dbUser.firstname, USER.firstname);
    assert.strictEqual(dbUser.lastname, USER.lastname);
    assert.strictEqual(dbUser.email, USER.email);
    assert.match(dbUser.password, /\$argon2id/); // on s'assure que le mot de passe est bien haché
  });

  it("should return the created user with the right properties", async () => {
    // Act
    const httpResponse = await fetch("http://localhost:7357/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(USER)
    });
    const returnedUser = await httpResponse.json();

    // Assert (réponse HTTP)
    assert.strictEqual(httpResponse.status, 201);
    
    assert.ok(returnedUser.id);
    assert.strictEqual(returnedUser.firstname, USER.firstname);
    assert.strictEqual(returnedUser.lastname, USER.lastname);
    assert.strictEqual(returnedUser.email, USER.email);
    assert.ok(returnedUser.password === undefined);
  });
});
