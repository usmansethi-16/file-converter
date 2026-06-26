import express from 'express';
import path from 'path';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import slowDown from 'express-slow-down';
import { createServer as createViteServer } from 'vite';

import { env } from './src/config/env';
import { initDirectories } from './src/config/directories';
import apiRoutes from './src/routes/api';
import { errorHandler } from './src/middlewares/error.middleware';
import { startCleanupJob } from './src/utils/cleanup';

async function startServer() {
  // Initialize app
  const app = express();
  const PORT = env.PORT;

  // Trust proxy for rate limiting behind reverse proxies
  app.set('trust proxy', 1);

  // Setup directories
  initDirectories();
  startCleanupJob();

  // Security Middlewares
  app.use(helmet({
    contentSecurityPolicy: false, // Disabled for dev with Vite
    crossOriginEmbedderPolicy: false,
  }));
  
  app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'DELETE'],
  }));

  // Logging
  app.use(morgan('dev'));

  // Rate Limiting
  const limiter = rateLimit({
    windowMs: env.RATE_LIMIT_WINDOW,
    max: env.RATE_LIMIT_MAX,
    message: 'Too many requests, please try again later.',
    validate: { xForwardedForHeader: false },
  });
  
  const speedLimiter = slowDown({
    windowMs: env.RATE_LIMIT_WINDOW,
    delayAfter: env.RATE_LIMIT_MAX / 2, // allow half the limit at full speed, then delay
    delayMs: (hits) => hits * 100, // add 100ms of delay per request above delayAfter
    validate: { xForwardedForHeader: false },
  });

  app.use('/api/', limiter);
  app.use('/api/', speedLimiter);

  // Parsers
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ success: true, message: 'Server is healthy' });
  });
  
  app.use('/api', apiRoutes);

  // Global Error Handler
  app.use(errorHandler);

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`[Server] Running on http://localhost:${PORT}`);
  });
}

startServer();
