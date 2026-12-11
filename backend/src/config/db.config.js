import mongoose from "mongoose";
import chalk from "chalk";
const connectDatabase = async () => {
  try {
    const connection = await mongoose.connect(process.env.DB_URI);

    console.log(chalk.green(`MongoDB connected: ${connection.connection.host}`));
  } catch (error) {
    console.error(chalk.red("MongoDB connection failed:"), error);
    process.exit(1);
  }
};

export default connectDatabase;
