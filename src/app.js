import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { logger } from './middlewares/logger.js';
import usersRoutes from './routes/users.routes.js';
import booksRoutes from './routes/books.routes.js';
import { notFound, errorHandler } from './middlewares/errorHandler.js';

dotenv.config();

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use(logger);

  app.use('/api/users', usersRoutes);
  app.use('/api/books', booksRoutes);

  app.get('/api/health', (req, res) => res.json({ ok: true }));

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
