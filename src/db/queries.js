const pool = require("./pool");

async function getSettings(...settings) {
  const { rows } = await pool.query(
    "SELECT settings.key, settings.value FROM settings WHERE settings.key = ANY($1)",
    [settings],
  );
  return rows;
}

async function getUserByUsername(username) {
  const { rows } = await pool.query(
    "SELECT users.id FROM users WHERE users.username = $1",
    [username],
  );
  return rows[0];
}

async function postUser(username) {
  await pool.query("INSERT INTO users (username) VALUES ($1)", [username]);
}

async function getPage(pageSlug) {
  const { rows } = await pool.query(
    "SELECT pages.id, pages.slug, pages.title, pages.button FROM pages WHERE pages.slug = $1 AND pages.is_published = true",
    [pageSlug],
  );

  return rows[0];
}

async function getNavigation() {
  const { rows } = await pool.query(
    "SELECT nv.label, pages.slug FROM navigation_items nv JOIN pages ON nv.page_id = pages.id WHERE nv.is_visible = true ORDER BY nv.sort_order ASC",
  );
  return rows;
}

async function getMessages() {
  const { rows } = await pool.query(
    "SELECT messages.id, messages.user_id, users.username, messages.content, messages.added FROM messages JOIN users ON messages.user_id = users.id ORDER BY messages.added ASC",
  );
  return rows;
}

async function getMessage(userId, messageId) {
  const { rows } = await pool.query(
    "SELECT users.username, messages.id, messages.user_id, messages.content, messages.added FROM messages JOIN users ON messages.user_id = users.id WHERE users.id = $1 AND messages.id = $2",
    [userId, messageId],
  );
  return rows[0];
}

async function postMessage(userId, messageContent, messageAdded) {
  await pool.query(
    "INSERT INTO messages (user_id, content, added) VALUES ($1, $2, $3)",
    [userId, messageContent, messageAdded],
  );
}

async function putMessage(userId, messageId, content) {
  const { rows } = await pool.query(
    "UPDATE messages SET content = $3 WHERE EXISTS (SELECT users.id FROM users WHERE messages.user_id = users.id AND users.id = $1 AND messages.id = $2)",
    [userId, messageId, content],
  );
  return rows[0];
}

async function deleteMessage(userId, messageId) {
  await pool.query(
    "DELETE FROM messages WHERE EXISTS (SELECT users.id FROM users WHERE messages.user_id = users.id AND users.id = $1 AND messages.id = $2)",
    [userId, messageId],
  );
}

async function getForm(formName) {
  const { rows } = await pool.query(
    "SELECT * FROM forms WHERE forms.name = $1",
    [formName],
  );
  return rows[0];
}

async function getFormFields(formId) {
  const { rows } = await pool.query(
    "SELECT fi.label, ft.html_element AS element, ft.type, fi.name, fi.placeholder, fi.required FROM form_fields ff JOIN fields fi ON ff.field_id=fi.id JOIN field_types ft ON fi.field_type_id=ft.id WHERE ff.form_id=$1 ORDER BY ff.sort_order ASC",
    [formId],
  );
  return rows;
}

async function getNotification(type, status, action) {
  const { rows } = await pool.query(
    "SELECT status, message FROM notifications n WHERE n.type = $1 AND n.status = $2 AND n.action = $3",
    [type, status, action],
  );
  return rows[0];
}

module.exports = {
  getSettings,
  getUserByUsername,
  postUser,
  getPage,
  getNavigation,
  getMessages,
  getMessage,
  postMessage,
  putMessage,
  deleteMessage,
  getForm,
  getFormFields,
  getNotification,
};
