import { createServer } from 'http';
import { createApp } from './app';
import { env } from './config/env';
import { logger } from './logger';
const app = createApp();
const server = createServer(app);
server.listen(env.PORT, () => {
    logger.info({ port: env.PORT }, 'API listening');
});
