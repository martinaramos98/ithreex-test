import { configDotenv } from "dotenv";
import { defineConfig, env } from "prisma/config";

configDotenv();
export default defineConfig({
  schema: "src/prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  engine: "classic",
  datasource: {
    url: env("DATABASE_URL"),
  },
});
