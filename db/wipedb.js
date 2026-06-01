import { Client } from "pg";
import connectionString from "./config";

const SQL = `
`;

async function main() {
  console.log("Wiping tables...");
  const client = new Client({connectionString});
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("Tables wiped.");
}

main();
