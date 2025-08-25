import { createServer } from 'http';
import { createApp } from './app.js';
import { env } from './config/env.js';
import { logger } from './logger.js';
const app = createApp();
const server = createServer(app);
server.listen(env.PORT, () => {
    logger.info({ port: env.PORT }, 'API listening');
});
