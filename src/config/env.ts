import dotenv from 'dotenv';
dotenv.config();

export const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '3000', 10),
  DATABASE_URL: process.env.DATABASE_URL || '',
  REDIS_URL: process.env.REDIS_URL || '',
  SUPABASE_JWKS_URL: process.env.SUPABASE_JWKS_URL || '',
  SUPABASE_JWT_ISSUER: process.env.SUPABASE_JWT_ISSUER || '',
  SUPABASE_JWT_AUDIENCE: process.env.SUPABASE_JWT_AUDIENCE || undefined,
  
  SPACES_ENDPOINT: process.env.SPACES_ENDPOINT || '',
  SPACES_REGION: process.env.SPACES_REGION || 'us-east-1',
  SPACES_BUCKET: process.env.SPACES_BUCKET || '',
  SPACES_KEY: process.env.SPACES_KEY || '',
  SPACES_SECRET: process.env.SPACES_SECRET || '',
};

export type Role = 'attendee' | 'organizer' | 'admin';
