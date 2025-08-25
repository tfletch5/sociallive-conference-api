import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { api } from './routes/index.js';
import { limiter } from './middleware/rateLimit.js';
import { idempotency } from './middleware/idempotency.js';

export function createApp() {
  const app = express();
  app.use(helmet());
  app.use(cors());
  app.use(express.json({ limit: '1mb' }));
  app.use(limiter);
  app.use(idempotency);

  app.use('/api', api);

  app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  });

  return app;
}
