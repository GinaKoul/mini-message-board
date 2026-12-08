const db = require("../db/queries");

async function navigationMiddleware(req, res, next) {
  try {
    let navLinks = await db.getNavigation();
    res.locals.navLinks = navLinks;
    next();
  } catch (err) {
    next(err);
  }
}

module.exports = { navigationMiddleware };
