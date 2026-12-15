const db = require("../db/queries");

async function notificationMiddleware(req, res, next) {
  try {
    const { type, status, action } = req.query;
    const notification = await db.getNotification(type, status, action);

    res.locals.notification = {
      status: notification?.status ?? "",
      message: notification?.message ?? "",
    };
    next();
  } catch (err) {
    err.statusCode = 500;
    next(err);
  }
}

module.exports = {
  notificationMiddleware,
};
