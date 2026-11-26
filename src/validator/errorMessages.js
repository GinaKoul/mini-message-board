const errorMessages = {
  username:
    "Only letters, numbers, spaces and the symbols ', -, . are allowed.",
  text: "Only letters, numbers, spaces and the symbols ', -, !, ?, . and , are allowed.",
  required: "This field is required",
};

function required() {
  return errorMessages.required;
}

function min(value) {
  return `Must contain at least ${value} characters`;
}

function max(value) {
  return `Must not exceed ${value} characters`;
}

function username() {
  return errorMessages.username;
}

function text() {
  return errorMessages.text;
}

module.exports = {
  required,
  min,
  max,
  username,
  text,
};
