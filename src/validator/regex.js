const regex = {
  username: new RegExp(/^[\p{Letter}0-9.\s'\-]+$/u),
  text: new RegExp(/^[\p{Letter}0-9,.\s'\-'!?]+$/u),
};

function username() {
  return regex.username;
}

function text() {
  return regex.text;
}

module.exports = { username, text };
