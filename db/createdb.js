import { Client } from "pg";

const SQL = `
`;

async function main() {
  console.log("Creating tables...");
  const client = new Client({connectionString: process.env.DATABASE_URL});
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("Tables created.");
}

main();
