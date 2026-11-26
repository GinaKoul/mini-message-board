const rules = {
  messageUser: {
    type: "username",
    min: 2,
    max: 50,
    required: true,
  },
  messageText: {
    type: "text",
    min: 2,
    max: 500,
    required: true,
  },
};

const get = (field) => {
  return rules[field];
};

module.exports = { get };
