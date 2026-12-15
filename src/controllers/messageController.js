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
    const viewModel = await vm.getMessage(userId, messageId);

    let fieldNames = [];

    viewModel.form.fields.forEach((field) => {
      fieldNames.push(field.name);
    });

    viewModel.form.validation = createValidationResult(fieldNames);

    res.render("pages/message", viewModel);
  } catch (err) {
    next(err);
  }
}

async function editMessage(req, res, next) {
  try {
    const { userId, messageId } = req.params;
    const { success, validation, content } = req.body;

    if (!success) {
      const viewModel = await vm.getMessage(userId, messageId);
      viewModel.form.validation = validation;
      viewModel.edit = true;
      viewModel.form.validation = validation;

      const notification = await db.getNotification(
        "message",
        "error",
        "updated",
      );

      viewModel.notification = {
        status: notification?.status ?? "",
        message: notification?.message ?? "",
      };

      return res.render("pages/message", viewModel);
    }

    await db.putMessage(userId, messageId, content);

    return res.redirect("/?type=message&status=success&action=updated");
  } catch (err) {
    next(err);
  }
}

async function deleteMessage(req, res, next) {
  try {
    const { userId, messageId } = req.params;
    await db.deleteMessage(userId, messageId);
    return res
      .status(204)
      .redirect("/?type=message&status=success&action=deleted");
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

    return res.render("pages/new", viewModel);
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
      return res.render("pages/new", viewModel);
    }

    const { id } = await db.getUserByUsername(username);

    await db.postMessage(id, content, new Date());
    res.status(201).redirect("/?type=message&status=success&action=added");
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllMessages,
  getMessage,
  getCreateMessage,
  postMessageCreate,
  editMessage,
  deleteMessage,
};
