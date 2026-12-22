import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    globals: true,
    include: ["src/**/*.test.js"],
    setupFiles: ["./src/tests/setup.js"],
    testTimeout: 30000,
    hookTimeout: 30000,
    clearMocks: true,

    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      include: [
        "src/**/*.js",
      ],
      exclude: [
        "src/**/*.test.js",
        "src/tests/**",
      ],
      thresholds: {
        statements: 70,
        branches: 60,
        functions: 70,
        lines: 70,
      },
    },
  },
});