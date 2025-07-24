import { describe, it } from "node:test";
import { authedRequester } from "../../test/index.js";
import assert from "node:assert";

describe("Helmet middleware", () => {
  it("should remove unsafe headers from API response", async () => {
    const { headers } = await authedRequester.get("/levels");
    
    assert.equal(headers['x-powered-by'], undefined);
  });
});
