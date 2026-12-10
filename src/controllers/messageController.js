const db = require("../db/queries");
const vm = require("../models/viewModel");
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
    const viewModel = await vm.getCreateMessage();

    let fieldNames = [];

    viewModel.form.fields.forEach((field) => {
      fieldNames.push(field.name);
    });

    viewModel.form.validation = createValidationResult(fieldNames);

    res.render("pages/new", viewModel);
  } catch (err) {
    next(err);
  }
}

async function postMessageCreate(req, res, next) {
  try {
    const { success, validation, messageUsername, messageContent } = req.body;

    if (!success) {
      const viewModel = await vm.getCreateMessage();
      viewModel.form.validation = validation;
      return res.render("pages/new", viewModel);
    }

    let user = await db.getUserByUsername(messageUsername);

    if (!user) {
      const viewModel = await vm.getCreateMessage();
      validation.messageUsername.errors.push(
        "Username does not exist. Please provide another username or Sign Up",
      );
      viewModel.form.validation = validation;
      return res.render("pages/new", viewModel);
    }

    const { id } = await db.getUserByUsername(messageUsername);

    await db.postMessage(id, messageContent, new Date());
    res.redirect("/?success=message");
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
