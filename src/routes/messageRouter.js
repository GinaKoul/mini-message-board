const { Router } = require("express");
const messageController = require("../controllers/messageController");
const { validationMiddleware } = require("../middleware/validationMiddleware");
const { redirectMiddleware } = require("../middleware/redirectMiddleware");

const messageRouter = Router();

messageRouter.get("/", redirectMiddleware, messageController.getAllMessages);
messageRouter.get("/new", messageController.getCreateMessage);
messageRouter.post(
  "/new",
  validationMiddleware,
  messageController.postMessageCreate,
);
messageRouter.get(
  "/:username/messages/:messageId",
  messageController.getMessage,
);

module.exports = { messageRouter };
