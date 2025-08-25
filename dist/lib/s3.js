import { S3Client } from '@aws-sdk/client-s3';
import { env } from '../config/env.js';
export const s3 = new S3Client({
    region: env.SPACES_REGION,
    endpoint: env.SPACES_ENDPOINT,
    forcePathStyle: false,
    credentials: env.SPACES_KEY && env.SPACES_SECRET ? { accessKeyId: env.SPACES_KEY, secretAccessKey: env.SPACES_SECRET } : undefined,
});
