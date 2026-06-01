const { Client } = require("pg");
const config = require("./config");

const SQL = `
`;

async function main() {
  console.log("Creating tables...");
  const client = new Client(config);
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("Tables created.");
}

main();
