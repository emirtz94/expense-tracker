import { PrismaMariaDb } from '@prisma/adapter-mariadb'
import { PrismaClient } from '../generated/prisma/client';

const adapter = new PrismaMariaDb({
  host: "localhost",
  port: 3308,
  user: "root",
  password: "rootpassword",
  database: "expense-tracker",
  connectionLimit: 5,
});

const prisma = new PrismaClient({ adapter })


export { prisma };
