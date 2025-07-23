import { describe, it } from "node:test";
import { prisma } from "../models/index.js";
import { authedRequester } from "../../test/index.js";
import assert from "node:assert";

const safePrismaLevelCreate = prisma.level.create;

describe("globalErrorHandler", () => {

  it("should return a 500 when database is failing", async () => {
    // ARRANGE
    prisma.level.create = () => { throw new Error("Database error"); }; // Ecrase le comportement par défaut de prisma.level.create en lui faisant lever une exception grâce à un mock

    // ACT
    const httpResponse = await authedRequester.post("/levels", { name: "Un level valide" });

    // ASSERT
    assert.strictEqual(httpResponse.status, 500);
    assert.deepStrictEqual(httpResponse.data, { status: 500, error: "Internal server error" });

    // CLEAN UP (j'ai pas trouvé mieux)
    prisma.level.create = safePrismaLevelCreate;
  });
});