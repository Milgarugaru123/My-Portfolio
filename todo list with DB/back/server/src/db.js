import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client.ts";
import { dbName } from "../prisma7.config.ts";

const adapter = new PrismaMariaDb({
  host: `localhost`,
  user: `root`,
  port: `3306`,
  password: `1234`,
  database: `${dbName}`,
});

export const prisma = new PrismaClient({ adapter });
