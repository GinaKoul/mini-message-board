const CustomValidationError = require("../errors/CustomValidationError");
const fieldValidationResult = require("./fieldValidationResult");

const validationResult = async (req) => {
  let success = true;
  let results = {};

  for (let key in req.body) {
    try {
      results[key] = await fieldValidationResult(key, req.body[key]);

      if (results[key].errors.length > 0) {
        success = false;
      }
    } catch (err) {
      throw new CustomValidationError(
        `Error during ${key} validation. Details: ${err}`,
      );
    }
  }

  return {
    success,
    results,
  };
};

module.exports = { validationResult };
