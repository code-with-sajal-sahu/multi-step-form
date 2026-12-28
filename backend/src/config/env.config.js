import "dotenv/config";
import { z } from "zod";
import chalk from "chalk";
const envSchema = z
  .object({
    PORT: z.coerce.number().int().min(1).max(65535).default(5000),

    NODE_ENV: z
      .enum(["development", "production", "test"])
      .default("development"),

    DB_URI: z.string().min(1, "DB_URI is required"),

    CLIENT_URL: z.url().optional(),

    UPLOAD_DIR: z.string().min(1).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.NODE_ENV === "production" && !data.CLIENT_URL) {
      ctx.addIssue({
        code: "custom",
        path: ["CLIENT_URL"],
        message: "CLIENT_URL is required in production",
      });
    }
    if (data.NODE_ENV !== "production" && !data.CLIENT_URL) {
      data.CLIENT_URL = "http://localhost:5180";
    }
    if (data.NODE_ENV === "production" && !data.UPLOAD_DIR) {
      ctx.addIssue({
        code: "custom",
        path: ["UPLOAD_DIR"],
        message: "UPLOAD_DIR is required in production",
      });
    }
    if (
      data.NODE_ENV === "production" &&
      (data.DB_URI.includes("localhost") || data.DB_URI.includes("127.0.0.1"))
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["DB_URI"],
        message: "Production must not use a localhost MongoDB URI",
      });
    }
  });

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error(chalk.red.bold("\n✖ Invalid environment configuration\n"));
  result.error.issues.forEach((issue) => {
    const key = issue.path.join(".") || "ENV";

    console.error(
      `${chalk.yellow("  *")} ${chalk.cyan.bold(key)} ${chalk.gray("->")} ${chalk.red(issue.message)}`,
    );
  });

  console.error(chalk.gray("\nPlease check your .env file and try again.\n"));

  process.exit(1);
}

export const env = {
  ...result.data,
  CLIENT_URL: result.data.CLIENT_URL ?? "http://localhost:5180",
  UPLOAD_DIR: result.data.UPLOAD_DIR ?? "uploads",
};
