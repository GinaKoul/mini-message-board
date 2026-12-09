const { Router } = require("express");
const {
  getAllMessages,
  getMessage,
  getCreateMessage,
  postMessageCreate,
} = require("../controllers/messageController");
const { validationMiddleware } = require("../middleware/validationMiddleware");

const messageRouter = Router();

messageRouter.get("/", getAllMessages);
messageRouter.get("/new", getCreateMessage);
messageRouter.post("/new", validationMiddleware, postMessageCreate);
messageRouter.get("/:username/messages/:messageId", getMessage);

module.exports = { messageRouter };
