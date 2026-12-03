const app = require("./src/app");
const { loadEnvFile } = require("node:process");

const PORT = process.env.PORT || 3000;

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }

  console.log(`Listening to port ${PORT}`);
});
