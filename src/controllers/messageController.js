const db = require("../db/queries");
const pageModel = require("../models/pageModel");
const formModel = require("../models/formModel");
const messageModel = require("../models/messageModel");
const {
  createValidationResult,
} = require("../validator/createValidationResult");
const CustomNotFoundError = require("../errors/CustomNotFoundError");

async function getAllMessages(req, res, next) {
  try {
    const page = await pageModel.getPage("home");
    const messages = await messageModel.getAllMessages();

    if (!page) {
      throw new CustomNotFoundError("Home page not found");
    }

    if (!messages) {
      throw new CustomNotFoundError("No message found");
    }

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
    const { messageUser } = req.params;
    const page = await pageModel.getPage("message");
    const message = await messageModel.getMessageByUser(messageUser);

    if (!page) {
      throw new CustomNotFoundError("Message page not found");
    }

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
    const page = await pageModel.getPage("new");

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
      const page = await pageModel.getPage("new");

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

      res.render("pages/new", {
        page,
        form,
      });
      return;
    }

    await messageModel.postMessage(messageUsername, messageContent, new Date());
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
