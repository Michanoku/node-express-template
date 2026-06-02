import pool from "../db/pool";
import request from "supertest";
import app from "../app.js";

test("db connection", async () => {
  const result = await pool.query("SELECT NOW()");
  
  expect(result.rows).toHaveLength(1);
});