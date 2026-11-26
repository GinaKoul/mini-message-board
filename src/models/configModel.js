const { readJSONFile } = require("../utils/handleStorage");

async function getAppTitle() {
  const config = await readJSONFile("../db/config.json");
  return config["appTitle"];
}

async function getCopyRight() {
  const config = await readJSONFile("../db/config.json");
  return config["copyright"];
}

module.exports = { getAppTitle, getCopyRight };
