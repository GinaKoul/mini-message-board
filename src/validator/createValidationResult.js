const createFieldResult = () => ({
  valid: true,
  errors: [],
  value: "",
});

const createValidationResult = (fields) => {
  let results = {};

  fields.forEach((field) => {
    results[field] = createFieldResult();
  });

  return results;
};

module.exports = { createValidationResult };
