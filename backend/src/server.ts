import { app } from './app';
import { connectDB } from './config/db';
import { env } from './config/env';

const startServer = async (): Promise<void> => {
  await connectDB(env.MONGO_URI);
  app.listen(env.PORT, () => {
    console.log(`Server listening on port ${env.PORT}`);
  });
};

void startServer();
