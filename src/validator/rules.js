const rules = {
  messageUsername: {
    type: "username",
    min: 2,
    max: 50,
    required: true,
  },
  messageContent: {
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
