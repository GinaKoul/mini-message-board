const { Router } = require("express");
const messageController = require("../controllers/messageController");
const { validationMiddleware } = require("../middleware/validationMiddleware");
const { redirectMiddleware } = require("../middleware/redirectMiddleware");

const messageRouter = Router();

messageRouter.get("/", redirectMiddleware, messageController.getAllMessages);
messageRouter.get("/messages/new", messageController.getCreateMessage);
messageRouter.post(
  "/messages/new",
  validationMiddleware,
  messageController.postMessageCreate,
);
messageRouter.post(
  "/users/:userId/messages/:messageId/delete",
  messageController.deleteMessage,
);
messageRouter.get(
  "/users/:userId/messages/:messageId",
  messageController.getMessage,
);

module.exports = { messageRouter };
