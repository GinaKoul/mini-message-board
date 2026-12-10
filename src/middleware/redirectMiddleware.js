const successMessages = {
  signup: "New user created",
  message: "Message added successfully",
};

async function redirectMiddleware(req, res, next) {
  try {
    const success = req.query.success;
    const successMessage = successMessages[success];
    res.locals.success = successMessage ? successMessage : "";
    next();
  } catch (err) {
    next(err);
  }
}

module.exports = {
  redirectMiddleware,
};
