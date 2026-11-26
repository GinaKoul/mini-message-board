const { readJSONFile, writeJSONFile } = require("../utils/handleStorage");

async function getAllMessages() {
  const messages = await readJSONFile("../db/messages.json");

  return messages;
}

async function postMessage(messageText, messageUser, messageDate) {
  const messages = await readJSONFile("../db/messages.json");

  messages.push({
    text: messageText,
    user: messageUser,
    added: messageDate,
  });

  writeJSONFile("../db/messages.json", messages);
}

async function getMessageByUser(messageUser) {
  const messages = await readJSONFile("../db/messages.json");

  return messages.find((message) => message.user === messageUser);
}

module.exports = { getAllMessages, postMessage, getMessageByUser };
