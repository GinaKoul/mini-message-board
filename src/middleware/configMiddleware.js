const CustomNotFoundError = require("../errors/CustomNotFoundError");
const config = require("../models/configModel");

async function configMiddleware(req, res, next) {
  try {
    let appTitle = await config.getAppTitle();
    let appCopyright = await config.getCopyRight();

    if (!appTitle) {
      throw new CustomNotFoundError("App title not configured");
    }

    if (!appCopyright) {
      throw new CustomNotFoundError("Copyright not configured");
    }

    res.locals.appTitle = appTitle;
    res.locals.appCopyright = appCopyright;

    next();
  } catch (err) {
    next(err);
  }
}

module.exports = { configMiddleware };
