const express = require("express");
require("dotenv").config();
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const examRoutes = require("./src/modules/exam/exam.routes");
const AppDataSource = require("./src/config/data-source");
const logger = require("./src/common/logger");
const PORT = process.env.PORT || 8000;
AppDataSource.initialize()
  .then(() => {
    logger.info("Data Source has been initialized!");
    const server = app.listen(PORT, () => {
      logger.info(`server is running on PORT: ${PORT}`);
    });

    //gracefull shutdown to close the server
    const shutdown = async (signal) => {
      try {
        await AppDataSource.destroy();
        logger.info(`Closed db connection`);
      } catch (error) {
        logger.error(
          `Error occurred while closing db connection: ${error.message}`
        );
        process.exit(1);
      }
      logger.info(`Received ${signal}. Closing server...`);
      server.close();
      process.exit(0);
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  })
  .catch((error) => {
    logger.error("Error during Data Source initialization", error);
  });
app.use("/exam", examRoutes);
