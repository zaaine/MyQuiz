import assert from "node:assert";
import { describe, it } from "node:test";
import { prisma } from "../models/index.js";
import { getAxiosRequester } from "../../test/index.js";

describe("[GET] /api/users", () => {

  it("should return an array containing the users from the database", async () => {  
    // Arrange
    // - utiliser prisma pour insérer un user en BDD
    const databaseUsers = await prisma.user.createManyAndReturn({ data: [
      { firstname: "Alice", lastname: "Oclock", email: "alice@oclock.io", password: "P4$$word!", role: "admin" },
      { firstname: "Bobby", lastname: "Oclock", email: "bobby@oclock.io", password: "P4$$word!", role: "member" },
    ] });

    // Act
    // - appel API
    const httpRequester = await getAxiosRequester(databaseUsers[0]);
    const { data: responseUsers } = await httpRequester.get("/users"); // data = le body jsonifié

    // Assert
    // - s'assurer que le retour de l'API correspond bien à l'utilisateur qu'on a inséré en base avec prisma
    assert.strictEqual(responseUsers.length, 2); // On vérifie que c'est un tableau avec 3 éléments
    assert.strictEqual(responseUsers[0].id, databaseUsers[0].id); // On vérifie que l'ID reçu pour Alice est bien le même que celui la BDD
    assert.strictEqual(responseUsers[1].id, databaseUsers[1].id);
    assert.strictEqual(responseUsers[0].email, "alice@oclock.io");
    assert.strictEqual(responseUsers[1].email, "bobby@oclock.io");
  });

  it("should return users with the necessary properties", async () => {
    // Arrange
    const databaseAlice = await prisma.user.create({ data: {
      firstname: "Alice", lastname: "Oclock", email: "alice@oclock.io", password: "P4$$word!", role: "admin"
    } });

    // Act
    const httpRequester = await getAxiosRequester(databaseAlice);
    const { data } = await httpRequester.get("/users");
    const apiAlice = data[0];

    // Assert
    assert.deepStrictEqual(apiAlice, {
      id: databaseAlice.id,
      firstname: databaseAlice.firstname,
      lastname: databaseAlice.lastname,
      email: databaseAlice.email,
      role: databaseAlice.role,
      created_at: databaseAlice.created_at.toISOString(),
      updated_at: databaseAlice.updated_at.toISOString()
    });
  });

  it("should accept the 'limit' query param", async () => {
    // Arrange
    const databaseUsers = await prisma.user.createManyAndReturn({ data: [
      { firstname: "Charlie", lastname: "Smith", email: "charlie@example.com", password: "SecurePass1!", role: "admin" },
      { firstname: "Diana", lastname: "Johnson", email: "diana@example.com", password: "MyPass123!" },
      { firstname: "Edward", lastname: "Brown", email: "edward@example.com", password: "StrongPwd2!" },
      { firstname: "Fiona", lastname: "Davis", email: "fiona@example.com", password: "SafeWord4!" },
      { firstname: "George", lastname: "Wilson", email: "george@example.com", password: "Password5!" }
    ]});
    const NB_OF_REQUESTED_USERS = 3;
      
    // Act
    const httpRequester = await getAxiosRequester(databaseUsers[0]);
    const { data: users } = await httpRequester.get(`/users?limit=${NB_OF_REQUESTED_USERS}`);
    
    // Assert
    assert.strictEqual(users.length, NB_OF_REQUESTED_USERS);
  });

  it("should reject the request if the requester is not an admin", async () => {
    // ARRANGE
    const userThatIsNotAdmin = await prisma.user.create({ data: {
      firstname: "John", lastname: "Doe", email: "john@oclock.io", password: "123456", role: "member"
    }}); // Créer un utilisateur qui n'a pas les droits sur la route
    const httpRequester = await getAxiosRequester(userThatIsNotAdmin);
    
    // ACT
    const httpResponse = await httpRequester.get("/users", { validateStatus: () => true });
    // Normalement, axios lève une exception lorsque le status est >= 4XX
    // Ici, avec le validateStatus(), on empeche cette exception d'être levée pour faciliter la lecture du test
    
    // ASSERT
    assert.strictEqual(httpResponse.data.status, 403);
  });
});
