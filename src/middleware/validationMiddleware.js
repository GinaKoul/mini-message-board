const { validationResult } = require("../validator/validationResult");

async function validationMiddleware(req, res, next) {
  try {
    let validation = await validationResult(req);

    if (!validation) {
      throw new CustomValidationError(
        `Error during form validation. Details: ${err}`,
      );
    }

    req.body.success = validation.success;
    req.body.validation = validation.results;

    next();
  } catch (err) {
    next(err);
  }
}

module.exports = { validationMiddleware };
