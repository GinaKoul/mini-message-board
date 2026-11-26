const errorMessages = require("./errorMessages");
const regex = require("./regex");

const validate = (fieldValue) => {
  let value = fieldValue;
  let results = [];
  return {
    isMin: (minimum) => {
      if (value.trim().length < minimum)
        results.push(errorMessages.min(minimum) || "");
    },
    isMax: (maximum) => {
      if (value.length > maximum)
        results.push(errorMessages.max(maximum) || "");
    },
    isRequired: () => {
      if (value.trim().length <= 0)
        results.push(errorMessages.required() || "");
    },
    isUsername: () => {
      if (!regex.username().test(value))
        results.push(errorMessages.username() || "");
    },
    isText: () => {
      if (!regex.text().test(value)) results.push(errorMessages.text() || "");
    },
    getResults: () => {
      return results;
    },
  };
};

module.exports = validate;
