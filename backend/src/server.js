import dotenv from "dotenv";
import chalk from "chalk";
import app from "./app.js";
dotenv.config();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(chalk.green(`Server running on port ${PORT}`));
  console.log(chalk.white.bold(`Local:    `), chalk.cyan(`http://localhost:${PORT}`));
});