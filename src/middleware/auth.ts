import { Request, Response, NextFunction } from 'express';
import jwt, { GetPublicKeyOrSecret } from 'jsonwebtoken';
import jwksClient from 'jwks-rsa';
import { env, Role } from '../config/env.js';
import { logger } from '../logger.js';

const client = jwksClient({
  jwksUri: env.SUPABASE_JWKS_URL,
  cache: true,
  cacheMaxEntries: 5,
  cacheMaxAge: 10 * 60 * 1000,
  rateLimit: true,
  jwksRequestsPerMinute: 10,
});

function getKey(header: jwt.JwtHeader, callback: (err: Error | null, key?: string) => void) {
  if (!header.kid) return callback(new Error('No KID in token header'));
  client.getSigningKey(header.kid, (err, key) => {
    if (err) return callback(err);
    const signingKey = key?.getPublicKey();
    callback(null, signingKey);
  });
}

export interface AuthUser {
  id: string;
  email?: string;
  role: Role;
  raw: any;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ error: 'Unauthorized' });
  const token = auth.replace('Bearer ', '');

  const verifyOptions: jwt.VerifyOptions = {
    audience: env.SUPABASE_JWT_AUDIENCE,
    issuer: env.SUPABASE_JWT_ISSUER || undefined,
    algorithms: ['RS256'],
  };

  jwt.verify(token, getKey as GetPublicKeyOrSecret, verifyOptions, (err, decoded) => {
    if (err || !decoded || typeof decoded === 'string') {
      logger.warn({ err }, 'JWT verification failed');
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const d: any = decoded;
    const role: Role = (d.app_metadata?.role || d.role || 'attendee') as Role;
    req.user = { id: d.sub, email: d.email, role, raw: d };
    next();
  });
}

export function requireRole(roles: Role[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    if (!roles.includes(req.user.role)) return res.status(403).json({ error: 'Forbidden' });
    next();
  };
}
