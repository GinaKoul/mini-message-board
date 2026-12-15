const path = require("node:path");
const express = require("express");
const { userRouter } = require("./routes/userRouter");
const { messageRouter } = require("./routes/messageRouter");
const { validationRouter } = require("./routes/validationRouter");
const { configMiddleware } = require("./middleware/configMiddleware");
const { navigationMiddleware } = require("./middleware/navigationMiddleware");

const app = express();

// Make req.body work
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "../public")));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(configMiddleware, navigationMiddleware);
app.use("/validate", validationRouter);
app.use("/", messageRouter);
app.use("/users", userRouter);

app.use((err, req, res, next) => {
  try {
    console.log(err);
    return res.status(err.statusCode || 500).render("pages/error", {
      status: err.statusCode,
      error: err.message,
    });
  } catch (error) {
    console.log(error);
    return res.status(err.statusCode || 500).send(err.message);
  }
});

module.exports = app;
