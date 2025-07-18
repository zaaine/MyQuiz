import { describe, it } from "node:test";
import { prisma } from "../models/index.js";
import assert from "node:assert";

describe("[GET] /api/levels", () => {
  it("should return all levels from the database", async () => {
    // Arrange
    const levels = await prisma.level.createManyAndReturn({ data: [
      { name: "Level 1" },
      { name: "Level 2" }
    ]});

    // Act
    const httpResponse = await fetch("http://localhost:7357/api/levels");
    const body = await httpResponse.json();
    
    // Assert
    assert.ok(false);
    assert.strictEqual(body.length, levels.length);
    assert.strictEqual(body[0].name, "Level 1");
    assert.strictEqual(body[1].name, "Level 2");
  });
});

describe("[POST] /api/levels", () => {
  it("should create a level in the databse", async () => {
    // Arrange
    const body = { name: "mon nouveau level" };

    // Act
    await fetch("http://localhost:7357/api/levels", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    }); // Idée : installer axios, dont la syntaxe est plus agréable

    // Assert
    const createdLevel = await prisma.level.findFirst({ where: { name: "mon nouveau level" }});
    assert.ok(createdLevel);
  });

  it("should return the created level with the right properties", async () => {
    // Arrange
    const body = { name: "mon nouveau level" };

    // Act
    const httpReponse = await fetch("http://localhost:7357/api/levels", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const createdLevel = await httpReponse.json();

    // Assert
    assert.ok(createdLevel.id);
    assert.ok(createdLevel.created_at);
    assert.ok(createdLevel.updated_at);
    assert.strictEqual(createdLevel.name, "mon nouveau level");
  });

  it("should return a 409 if the level to create is already taken", async () => {
    // Arrange
    // - créer un level en BDD
    const NAME = "DEJA PRIS";
    await prisma.level.create({ data: { name: NAME } });

    // Act
    // - tenter de creer le même 
    const httpReponse = await fetch("http://localhost:7357/api/levels", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: NAME })
    });
    const body = await httpReponse.json();

    // Assert
    // - 409
    assert.strictEqual(httpReponse.status, 409);
    // - body explicatif
    assert.match(body.error, /Tag name already taken/);
  });

  // TODO: déplacer ce test à un endroit agnostique du domaine des levels
  it("should return a 500 when database is failing", async (t) => {
    // Arrange
    // Ecrase le comportement par défaut de prisma.level.create en lui faisant lever une exception grâce à un mock
    prisma.level.create = t.mock.fn(() => { throw new Error("Database error"); });

    // Act
    const httpResponse = await fetch("http://localhost:7357/api/levels", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Un level valide" })
    });
    const body = await httpResponse.json();

    // Assert
    assert.strictEqual(httpResponse.status, 500);
    assert.deepStrictEqual(body, { status: 500, error: "Internal server error" });
  });
});

describe("[PATCH] /api/levels/:id", () => {
  it("should update the level name in the database", async () => {
    // Arrange
    const [levelToUpdate] = await prisma.level.createManyAndReturn({ data: [
      { name: "A mettre à jour"}
    ]});
    const NEW_NAME = "Nouveau nom du niveau";

    // Act
    const httpResponse = await fetch(`http://localhost:7357/api/levels/${levelToUpdate.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: NEW_NAME })
    });
    const updatedLevel = await httpResponse.json();

    // Assert
    assert.strictEqual(httpResponse.status, 200);
    assert.strictEqual(updatedLevel.name, NEW_NAME);
    assert.notEqual(updatedLevel.created_at, updatedLevel.updated_at);
  });
});