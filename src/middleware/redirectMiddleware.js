const successMessages = {
  user: {
    added: "New user created",
  },
  message: {
    added: "Message added successfully",
    delete: "Message deleted successfully",
  },
};

async function redirectMiddleware(req, res, next) {
  try {
    const { type, success } = req.query;

    const messageType = successMessages[type];
    if (!messageType) {
      res.locals.success = "";
      next();
      return;
    }

    const messageSuccess = messageType[success];

    if (!messageSuccess) {
      res.locals.success = "";
      next();
      return;
    }

    res.locals.success = messageSuccess;
    next();
  } catch (err) {
    next(err);
  }
}

module.exports = {
  redirectMiddleware,
};
