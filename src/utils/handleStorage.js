const path = require("node:path");
const fs = require("fs/promises");

async function readJSONFile(pathToFile) {
  try {
    const filePath = path.join(__dirname, pathToFile);
    let fileData = await fs.readFile(filePath, { encoding: "utf8" });
    return JSON.parse(fileData);
  } catch (err) {
    console.error(err.message);
  }
}

async function writeJSONFile(pathToFile, updatedContent) {
  try {
    const filePath = path.join(__dirname, pathToFile);
    const content = JSON.stringify(updatedContent, null, 4);
    await fs.writeFile(filePath, content, { encoding: "utf8" });
  } catch (err) {
    console.error(err.message);
  }
}

module.exports = { readJSONFile, writeJSONFile };
