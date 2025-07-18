export class HttpClientError extends Error {
  status: number;

  constructor(message: string, { status }: { status: number }) {
    super(message);
    this.status = status;
  }
}
export class BadRequestError extends HttpClientError {
  constructor(message: string) {
    super(message, { status: 400 });
  }
}

export class NotFoundError extends HttpClientError {
  constructor(message: string) {
    super(message, { status: 404 });
  }
}

export class ConflictError extends HttpClientError {
  constructor(message: string) {
    super(message, { status: 409 });
  }
}
