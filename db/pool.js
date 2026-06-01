import { Pool } from "pg";
import connectionString from "./config";

export default new Pool({connectionString});
