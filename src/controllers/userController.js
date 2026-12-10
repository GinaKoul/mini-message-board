const db = require("../db/queries");
const vm = require("../models/viewModel");
const {
  createValidationResult,
} = require("../validator/createValidationResult");
//const CustomNotFoundError = require("../errors/CustomNotFoundError");

async function getSignUp(req, res, next) {
  try {
    const viewModel = await vm.getSignUp();

    let fieldNames = [];

    viewModel.form.fields.forEach((field) => {
      fieldNames.push(field.name);
    });

    viewModel.form.validation = createValidationResult(fieldNames);

    res.render("pages/signup", viewModel);
  } catch (err) {
    next(err);
  }
}

async function postSignUp(req, res, next) {
  try {
    const { success, validation, messageUsername } = req.body;

    if (!success) {
      const viewModel = await vm.getSignUp();
      viewModel.form.validation = validation;
      return res.render("pages/signup", viewModel);
    }

    let user = await db.getUserByUsername(messageUsername);
    if (user) {
      const viewModel = await vm.getSignUp();
      validation.messageUsername.errors.push(
        "Username taken. Try another username",
      );
      viewModel.form.validation = validation;
      return res.render("pages/signup", viewModel);
    }

    await db.postUser(messageUsername);
    res.redirect("/?success=signup");
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getSignUp,
  postSignUp,
};
