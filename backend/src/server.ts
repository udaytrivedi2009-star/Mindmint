import { createApp } from './app';
import { connectDB } from './config/db';
import { env } from './config/env';

const startServer = async (): Promise<void> => {
  try {
    // Connect to MongoDB
    await connectDB(env.MONGO_URI);

    // Create Express application
    const app = createApp();

    // Start server
    app.listen(env.PORT, () => {
      console.log(`Server listening on port ${env.PORT}`);
      console.log('LMS backend started successfully.');
    });

  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

void startServer();