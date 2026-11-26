class CustomValidationError extends Error {
  constructor(message) {
    super(message);
    this.statusCode = 500;
    this.name = "ValidationError";
  }
}

module.exports = CustomValidationError;
