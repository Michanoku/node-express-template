const pool = require("../db/pool");
const request = require("supertest");
const app = require("../app");

test("db connection", async () => {
  const result = await pool.query("SELECT NOW()");
  
  expect(result.rows).toHaveLength(1);
});