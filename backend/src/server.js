import "dotenv/config";
import app from "./app.js";
import chalk from "chalk";
import connectDatabase from "./config/db.config.js";
import { env } from "./config/env.config.js";

const PORT = env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDatabase();

    app.listen(PORT, () => {
      console.log(chalk.green(`Server running on port ${PORT}`));
      console.log(
        chalk.white.bold(`Local:    `),
        chalk.cyan(`http://localhost:${PORT}`),
      );
    });
  } catch (error) {
    console.error(chalk.red("Server startup failed:"), error);
    process.exit(1);
  }
};

startServer();
