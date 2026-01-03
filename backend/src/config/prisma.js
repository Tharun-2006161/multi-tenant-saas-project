// Prisma database configuration
// Uses DATABASE_URL from environment variables for DB connection


import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
export default prisma;
