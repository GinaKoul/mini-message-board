const db = require("../db/queries");
const {
  createValidationResult,
} = require("../validator/createValidationResult");
const CustomNotFoundError = require("../errors/CustomNotFoundError");

async function getAllMessages(req, res, next) {
  try {
    const page = await db.getPage("home");

    if (!page) {
      throw new CustomNotFoundError("Home page not found");
    }

    const messages = await db.getMessages();

    if (!messages) {
      throw new CustomNotFoundError("No message found");
    }

    page.cardButton = "Open";

    res.render("pages/home", {
      page,
      messages,
    });
  } catch (err) {
    next(err);
  }
}

async function getMessage(req, res, next) {
  try {
    const { username, messageId } = req.params;
    const page = await db.getPage("message");

    if (!page) {
      throw new CustomNotFoundError("Message page not found");
    }

    const message = await db.getMessage(username, messageId);

    if (!message) {
      throw new CustomNotFoundError("Message not found");
    }

    res.render("pages/message", {
      page,
      message,
    });
  } catch (err) {
    next(err);
  }
}

async function getCreateMessage(req, res, next) {
  try {
    const page = await db.getPage("new");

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

    let fieldNames = [];

    fields.forEach((field) => {
      fieldNames.push(field.name);
    });

    form.fields = fields;
    form.validation = createValidationResult(fieldNames);

    res.render("pages/new", {
      page,
      form,
    });
  } catch (err) {
    next(err);
  }
}

async function postMessageCreate(req, res, next) {
  try {
    const { success, validation, messageUsername, messageContent } = req.body;

    if (!success) {
      const page = await db.getPage("new");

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
      form.validation = validation;

      return res.render("pages/new", {
        page,
        form,
      });
    }

    let user = await db.getUserByUsername(messageUsername);

    // TODO: fix error user does not exist

    if (!user) {
      await db.postUser(messageUsername);
      // validation.messageUsername.errors.push("User does not exist");
      // console.log(validation.messageUsername);
    }

    const { id } = await db.getUserByUsername(messageUsername);

    await db.postMessage(id, messageContent, new Date());
    res.redirect("/");
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllMessages,
  getMessage,
  getCreateMessage,
  postMessageCreate,
};
