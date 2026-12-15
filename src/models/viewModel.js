const db = require("../db/queries");
const CustomNotFoundError = require("../errors/CustomNotFoundError");

async function getMessage(userId, messageId) {
  const page = await db.getPage("messages");
  if (!page) {
    throw new CustomNotFoundError("Message page not found");
  }

  const message = await db.getMessage(userId, messageId);
  if (!message) {
    throw new CustomNotFoundError("Message not found");
  }

  let form = await db.getForm("editMessage");
  if (!form) {
    throw new CustomNotFoundError("Edit Message form not found");
  }

  let fields = await db.getFormFields(form["id"]);
  if (!fields) {
    throw new CustomNotFoundError("Edit Message form fields not found");
  }

  form.fields = fields;
  form.action = `users/${userId}/messages/${messageId}/edit`;

  return {
    page,
    message,
    form,
    edit: false,
  };
}

async function getSignUp() {
  const page = await db.getPage("users/signup");
  if (!page) {
    throw new CustomNotFoundError("Sign Up page not found");
  }

  let form = await db.getForm("signup");
  if (!form) {
    throw new CustomNotFoundError("Sign Up form not found");
  }

  let fields = await db.getFormFields(form["id"]);
  if (!fields) {
    throw new CustomNotFoundError("Sign Up form fields not found");
  }

  form.fields = fields;
  form.action = page.slug;

  return {
    page,
    form,
  };
}

async function getCreateMessage() {
  const page = await db.getPage("messages/new");
  if (!page) {
    throw new CustomNotFoundError("Message page not found");
  }
  let form = await db.getForm("newMessage");
  if (!form) {
    throw new CustomNotFoundError("New message form not found");
  }
  let fields = await db.getFormFields(form["id"]);
  if (!fields) {
    throw new CustomNotFoundError("New message form fields not found");
  }
  form.fields = fields;
  form.action = page.slug;

  return {
    page,
    form,
  };
}

module.exports = {
  getMessage,
  getSignUp,
  getCreateMessage,
};
