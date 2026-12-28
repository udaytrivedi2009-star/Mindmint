
import { env } from "./config/env";
import { app } from "./app";
import { connectDB } from "./config/db";

const startServer = async (): Promise<void> => {
  try {
    await connectDB(env.MONGO_URI);

    app.listen(env.PORT, () => {
      console.log(`Server listening on port ${env.PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();
