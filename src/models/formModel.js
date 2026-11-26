const { readJSONFile } = require("../utils/handleStorage");

async function getForm(formName) {
  const forms = await readJSONFile("../db/forms.json");

  return forms.find((form) => form.name == formName);
}

module.exports = { getForm };
