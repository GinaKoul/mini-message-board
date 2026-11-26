const { readJSONFile } = require("../utils/handleStorage");

async function getNavLinks() {
  const links = await readJSONFile("../db/links.json");
  return links.filter((link) => link.type == "nav");
}

async function getLinkByHref(href) {
  const links = await readJSONFile("../db/links.json");
  return links.filter((link) => link.href == href);
}

module.exports = { getNavLinks, getLinkByHref };
