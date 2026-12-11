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
    const { userId, messageId } = req.params;
    const page = await db.getPage("messages");

    if (!page) {
      throw new CustomNotFoundError("Message page not found");
    }

    const message = await db.getMessage(userId, messageId);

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
    const { success, validation, username, content } = req.body;

    if (!success) {
      const viewModel = await vm.getCreateMessage();
      viewModel.form.validation = validation;
      return res.render("pages/new", viewModel);
    }

    let user = await db.getUserByUsername(username);

    if (!user) {
      const viewModel = await vm.getCreateMessage();
      validation.username.errors.push(
        "Username does not exist. Please provide another username or Sign Up",
      );
      viewModel.form.validation = validation;
      return res.render("pages/new", viewModel);
    }

    const { id } = await db.getUserByUsername(username);

    await db.postMessage(id, content, new Date());
    res.redirect("/?type=message&success=added");
  } catch (err) {
    next(err);
  }
}

async function deleteMessage(req, res, next) {
  try {
    const { userId, messageId } = req.params;
    await db.deleteMessage(userId, messageId);
    res.redirect("/?type=message&success=delete");
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllMessages,
  getMessage,
  getCreateMessage,
  postMessageCreate,
  deleteMessage,
};
