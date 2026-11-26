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
    let form = await formModel.getForm("newMessageForm");
    let fields = [];

    if (!page) {
      throw new CustomNotFoundError("Message page not found");
    }

    for (let key in form.fields) {
      fields.push(key);
    }

    form.validation = createValidationResult(fields);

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
    const { success, validation, messageText, messageUser } = req.body;

    if (!success) {
      const page = await pagesModel.getPage("new");
      let form = await formModel.getForm("newMessageForm");

      if (!page) {
        throw new CustomNotFoundError("Message page not found");
      }

      form.validation = validation;

      res.render("pages/new", {
        page,
        form,
      });
      return;
    }

    await messageModel.postMessage(messageText, messageUser, new Date());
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
