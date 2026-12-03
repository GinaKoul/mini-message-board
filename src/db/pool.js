const { Pool } = require("pg");
const { loadEnvFile } = require("node:process");

loadEnvFile();

module.exports = new Pool({
  connectionString: `postgresql://${process.env.DATABASE_USER}:${process.env.DATABASE_PASSWORD}@${process.env.DATABASE_HOST}:${process.env.DATABASE_PORT}/${process.env.DATABASE_NAME}`,
}).on("error", (err, client) => {
  console.error(
    "idle pg client error (pool will recover):",
    err.code,
    err.message,
    err.stack,
  );
});
