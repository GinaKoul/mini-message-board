const { Client } = require("pg");
const { loadEnvFile } = require("node:process");

loadEnvFile();

const SQL = `
  DROP TABLE IF EXISTS
    settings,
    users, 
    messages, 
    pages, 
    forms, 
    field_types, 
    fields, 
    form_fields, 
    navigation_items;
`;

async function main() {
  console.log("seeding");

  const client = new Client({
    connectionString: `postgresql://${process.env.DATABASE_USER}:${process.env.DATABASE_PASSWORD}@${process.env.DATABASE_HOST}:${process.env.DATABASE_PORT}/${process.env.DATABASE_NAME}`,
  });

  client.on("error", (err) => {
    console.error(
      "Something went wrong",
      err.position,
      err.code,
      err.message,
      err.stack,
    );
  });

  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
