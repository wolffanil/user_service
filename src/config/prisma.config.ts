import dotenv from "dotenv";

import { PrismaClient } from "../generated/prisma/client";

dotenv.config();

const user = process.env.POSTGRES_USER;
const password = process.env.POSTGRES_PASSWORD;
const host = process.env.POSTGRES_HOST;
const port = process.env.POSTGRES_PORT;
const database = process.env.POSTGRES_DATABASE;

const prisma = new PrismaClient({
  datasourceUrl: `postgresql://${user}:${password}@${host}:${port}/${database}`,
  omit: {
    user: {
      password: true,
    },
  },
});

export { prisma };
