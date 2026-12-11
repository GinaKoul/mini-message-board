const db = require("../db/queries");
const CustomNotFoundError = require("../errors/CustomNotFoundError");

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
  getSignUp,
  getCreateMessage,
};
