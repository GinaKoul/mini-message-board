const rules = require("./rules");
const validate = require("./validate");

const fieldValidationResult = async (type, value) => {
  let validation = validate(value);

  if (rules.get(type).required) {
    validation.isRequired();
  }

  if (rules.get(type).min) {
    validation.isMin(rules.get(type).min);
  }

  if (rules.get(type).max) {
    validation.isMax(rules.get(type).max);
  }

  switch (rules.get(type).type) {
    case "username":
      validation.isUsername();
      break;
    case "text":
      validation.isText();
      break;
  }

  let currentResults = validation.getResults();

  return {
    valid: currentResults.length <= 0,
    errors: currentResults,
    value,
  };
};

module.exports = fieldValidationResult;
