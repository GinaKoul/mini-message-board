const fieldValidationResult = require("../validator/fieldValidationResult");

async function fieldValidationMiddleware(req, res, next) {
  try {
    const { field } = req.params;
    const { value } = req.query;

    res.validationData = await fieldValidationResult(field, value);

    if (!res.validationData) {
      throw new CustomValidationError(
        `Error during ${field} validation. Details: ${err}`,
      );
    }

    next();
  } catch (err) {
    next(err);
  }
}

module.exports = { fieldValidationMiddleware };
