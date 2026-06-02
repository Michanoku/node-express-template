import { Pool } from "pg";

console.log("🔥 pool.js loaded");
console.log("🔥 DATABASE_URL =", process.env.DATABASE_URL);

export default new Pool({connectionString: process.env.DATABASE_URL});
