import { describe, it } from "node:test";
import { prisma } from "../models/index.js";
import assert from "node:assert";
import { getAxiosRequester } from "../../test/index.js";

describe("[GET] /api/levels", () => {
  it("should return all levels from the database", async () => {
    // Arrange
    const levels = await prisma.level.createManyAndReturn({ data: [
      { name: "Level 1" },
      { name: "Level 2" }
    ]});

    // Act
    const httpRequester = await getAxiosRequester();
    const { data: body } = await httpRequester.get("/levels");
    
    // Assert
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
    const httpRequester = await getAxiosRequester();
    await httpRequester.post("/levels", body);

    // Assert
    const createdLevel = await prisma.level.findFirst({ where: { name: "mon nouveau level" }});
    assert.ok(createdLevel);
  });

  it("should return the created level with the right properties", async () => {
    // Arrange
    const body = { name: "mon nouveau level" };

    // Act
    const httpRequester = await getAxiosRequester();
    const { data: createdLevel } = await httpRequester.post("/levels", body);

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
    const httpRequester = await getAxiosRequester();
    const { data: body } = await httpRequester.post("/levels", { name: NAME }, { validateStatus: () => true });

    // Assert
    // - 409
    assert.strictEqual(body.status, 409);
    // - body explicatif
    assert.match(body.error, /Tag name already taken/);
  });

  // TODO: déplacer ce test à un endroit agnostique du domaine des levels
  it("should return a 500 when database is failing", async () => {
    // Arrange
    // Ecrase le comportement par défaut de prisma.level.create en lui faisant lever une exception grâce à un mock
    const safePrismaLevelCreate = prisma.level.create;
    prisma.level.create = () => { throw new Error("Database error"); };

    // Act
    const httpRequester = await getAxiosRequester();
    const httpResponse = await httpRequester.post("/levels", { name: "Un level valide" }, { validateStatus: () => true });

    // Assert
    assert.strictEqual(httpResponse.status, 500);
    assert.deepStrictEqual(httpResponse.data, { status: 500, error: "Internal server error" });

    // Clean up (j'ai pas trouvé mieux)
    prisma.level.create = safePrismaLevelCreate;
  });
});

describe("[PATCH] /api/levels/:id", () => {
  it("should update the level name in the database", async () => {
    // Arrange
    const levelToUpdate = await prisma.level.create({ data:  { name: "A mettre à jour"} });
    const NEW_NAME = "Nouveau nom du niveau";

    // Act
    const httpRequester = await getAxiosRequester();
    const httpResponse = await httpRequester.patch(`/levels/${levelToUpdate.id}`, { name: NEW_NAME });

    // Assert
    assert.strictEqual(httpResponse.status, 200);
    assert.strictEqual(httpResponse.data.name, NEW_NAME);
    assert.notEqual(httpResponse.data.created_at, levelToUpdate.updated_at);
  });
});
