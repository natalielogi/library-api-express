import http from 'http';
import dotenv from 'dotenv';
import { connectDB, handleDBEvents } from './config/db.js';
import { createApp } from './app.js';

dotenv.config();

const PORT = Number(process.env.PORT) || 3005;
const HOST = '127.0.0.1';
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/library';

async function main() {
  try {
    await connectDB(MONGODB_URI);
    handleDBEvents();
    const app = createApp();
    const server = http.createServer(app);

    server.listen(PORT, HOST, () => {
      console.log(`🚀 Server listening at http://${HOST}:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

main();
