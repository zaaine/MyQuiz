import { describe, it } from "node:test";
import { prisma } from "../models/index.js"
import assert from "node:assert";

describe("[POST] /levels", () => {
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
});
