import mongoose from "mongoose";
import chalk from "chalk";

// Normal equality filters work normally.
// Example: Employee.findOne({
//   email: "john@example.com",
// });
// Intentional MongoDB operators may need mongoose.trusted().
// Example: Employee.find({
//   totalExperience: mongoose.trusted({
//     $gt: 5,
//   }),
// });
mongoose.set("sanitizeFilter", true);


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
