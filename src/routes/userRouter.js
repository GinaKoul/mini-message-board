const { Router } = require("express");
const userController = require("../controllers/userController");
const { validationMiddleware } = require("../middleware/validationMiddleware");

const userRouter = Router();

userRouter.get("/signup", userController.getSignUp);
userRouter.post("/signup", validationMiddleware, userController.postSignUp);

module.exports = {
  userRouter,
};
