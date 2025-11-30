export class AppError extends Error {
  statusCode: number;
  details?: unknown;
  constructor(message: string, statusCode = 500, details?: unknown, name = 'AppError') {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    this.name = name;
  }
}

export class ValidationError extends AppError {
  constructor(message: string, details?: unknown) {
    super(message, 400, details, 'VALIDATION_ERROR');
  }
}
