import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken, JWTPayload } from '../utils/jwt';
import { sendUnauthorized, sendForbidden } from '../utils/response';
import redis from '../config/redis';
import prisma from '../config/database';

export interface AuthRequest extends Request {
  user?: JWTPayload & { id: string };
}

export const authenticate = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      sendUnauthorized(res, 'No token provided');
      return;
    }

    const token = authHeader.substring(7);

    // Verify token
    const payload = verifyAccessToken(token);

    // Check if token is blacklisted
    const isBlacklisted = await redis.get(`blacklist:${token}`);
    if (isBlacklisted) {
      sendUnauthorized(res, 'Token has been revoked');
      return;
    }

    // Check if session exists
    if (payload.sessionId) {
      const sessionExists = await redis.get(`session:${payload.sessionId}`);
      if (!sessionExists) {
        sendUnauthorized(res, 'Session expired');
        return;
      }
    }

    // Verify user still exists and is active
    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: {
        id: true,
        email: true,
        role: true,
        status: true,
        accountLockedUntil: true,
      },
    });

    if (!user) {
      sendUnauthorized(res, 'User not found');
      return;
    }

    if (user.status !== 'ACTIVE') {
      sendUnauthorized(res, 'Account is not active');
      return;
    }

    if (user.accountLockedUntil && new Date(user.accountLockedUntil) > new Date()) {
      sendUnauthorized(res, 'Account is temporarily locked');
      return;
    }

    req.user = { ...payload, id: payload.userId };
    next();
  } catch (error) {
    sendUnauthorized(res, 'Invalid or expired token');
  }
};

export const authorize = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      sendUnauthorized(res);
      return;
    }

    if (!roles.includes(req.user.role)) {
      sendForbidden(res, 'Insufficient permissions');
      return;
    }

    next();
  };
};

export const requireMFA = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      sendUnauthorized(res);
      return;
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { mfaEnabled: true },
    });

    if (!user?.mfaEnabled) {
      sendForbidden(res, 'MFA is required for this action');
      return;
    }

    next();
  } catch (error) {
    sendForbidden(res, 'MFA verification failed');
  }
};
