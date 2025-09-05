const { DataSource } = require("typeorm");
require("dotenv").config();

const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 3306,
  username: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "Ganeshji@1234",
  database: process.env.DB_NAME || "exam",
  synchronize: true,
  logging: process.env.NODE_ENV === "development" ? true : false,
  entities: ["src/modules/**/**.entity.js"],
});

module.exports = AppDataSource;
