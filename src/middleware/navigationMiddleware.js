const db = require("../models/linkModel");

async function navigationMiddleware(req, res, next) {
  try {
    let navLinks = await db.getNavLinks();
    res.locals.navLinks = navLinks;

    next();
  } catch (err) {
    next(err);
  }
}

module.exports = { navigationMiddleware };
