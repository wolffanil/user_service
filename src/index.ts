import { app } from "./app";
import { connectToDB } from "./config/connect-db.config";

import dotenv from "dotenv";

dotenv.config();

const start = async () => {
  await connectToDB();

  const PORT = process.env.HTTP_PORT;

  app.listen(PORT, () => {
    console.log("Auth service working on port ", PORT);
  });
};

start();
