import { prisma } from "./prisma.config";

export async function connectToDB() {
  try {
    await prisma.$connect();

    console.log("Connect to DB success");
  } catch (error: any) {
    console.log("ERROR connect to DB", error.message);
    process.exit(1);
  }
}
