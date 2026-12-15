const { Router } = require("express");
const messageController = require("../controllers/messageController");
const { validationMiddleware } = require("../middleware/validationMiddleware");
const {
  notificationMiddleware,
} = require("../middleware/notificationMiddleware");

const messageRouter = Router();

messageRouter.get(
  "/",
  notificationMiddleware,
  messageController.getAllMessages,
);
messageRouter.get("/messages/new", messageController.getCreateMessage);
messageRouter.post(
  "/messages/new",
  validationMiddleware,
  messageController.postMessageCreate,
);
messageRouter.post(
  "/users/:userId/messages/:messageId/edit",
  notificationMiddleware,
  validationMiddleware,
  messageController.editMessage,
);
messageRouter.post(
  "/users/:userId/messages/:messageId/delete",
  messageController.deleteMessage,
);
messageRouter.get(
  "/users/:userId/messages/:messageId",
  notificationMiddleware,
  messageController.getMessage,
);

module.exports = { messageRouter };
