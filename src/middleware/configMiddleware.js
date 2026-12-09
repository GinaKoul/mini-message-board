const CustomNotFoundError = require("../errors/CustomNotFoundError");
const db = require("../db/queries");

async function configMiddleware(req, res, next) {
  try {
    const settings = await db.getSettings("appTitle", "copyright");

    if (!settings) {
      throw new CustomNotFoundError("App settings not found");
    }

    settings.forEach((setting) => {
      res.locals[setting.key] = setting.value;
    });

    next();
  } catch (err) {
    next(err);
  }
}

module.exports = { configMiddleware };
