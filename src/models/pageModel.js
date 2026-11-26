const { readJSONFile } = require("../utils/handleStorage");

async function getPage(pageName) {
  const pages = await readJSONFile("../db/pages.json");

  return pages.find((page) => page.name == pageName);
}

module.exports = { getPage };
