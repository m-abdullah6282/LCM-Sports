const { DataSource } = require("typeorm");
const path = require("path");

const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT) || 5432,
  username: process.env.DB_USERNAME || "postgres",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "lcm_sports",
  synchronize: true,
  logging: process.env.NODE_ENV === "development",
  entities: [path.join(__dirname, "../entities/*.js")],
  migrations: [path.join(__dirname, "../migrations/*.js")],
  subscribers: [],
});

module.exports = { AppDataSource };