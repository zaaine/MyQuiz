import { NotFoundError } from "../lib/errors.js";

export function notFoundMiddleware () {
  throw new NotFoundError("Resource not found");
}
