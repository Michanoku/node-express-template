import "dotenv/config";

const dbMap = {
  development: `${process.env.DB_NAME}_dev`,
  test: `${process.env.DB_NAME}_test`,
  production: process.env.DB_PROD,
};

const dbName = dbMap[process.env.NODE_ENV] || dbMap.development;

const connectionString = `postgresql://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:5432/${dbName}`;

export default connectionString;