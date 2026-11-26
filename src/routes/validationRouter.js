const { Router } = require("express");
const { getValidation } = require("../controllers/validationController");
const {
  fieldValidationMiddleware,
} = require("../middleware/fieldValidationMiddleware");

const validationRouter = Router();

validationRouter.get("/:field", fieldValidationMiddleware, getValidation);

module.exports = { validationRouter };
