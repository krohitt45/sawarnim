import type { Request, Response, NextFunction } from 'express';
import type { AdminRole } from '@prisma/client';
import { prisma } from '../config/database.js';
import { env } from '../config/env.js';
import { verifyAdminToken, hashToken } from '../utils/auth.js';
import { errorResponse } from '../utils/apiResponse.js';

export interface AuthenticatedAdmin {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  isActive: boolean;
}

declare global {
  namespace Express {
    interface Request {
      adminUser?: AuthenticatedAdmin;
      sessionToken?: string;
    }
  }
}

export async function requireAdminAuth(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    // 1. Extract token from Cookie or Authorization header
    let token = req.cookies?.[env.ADMIN_COOKIE_NAME];

    if (!token && req.headers.authorization) {
      const parts = req.headers.authorization.split(' ');
      if (parts.length === 2 && parts[0] === 'Bearer') {
        token = parts[1];
      }
    }

    if (!token) {
      res.status(401).json(errorResponse('Authentication required. Please log in to access admin resources.'));
      return;
    }

    // 2. Verify JWT signature & expiration
    const payload = verifyAdminToken(token);
    if (!payload) {
      res.status(401).json(errorResponse('Session expired or invalid token. Please log in again.'));
      return;
    }

    // 3. Verify session in DB
    const hashed = hashToken(token);
    const session = await prisma.adminSession.findUnique({
      where: { tokenHash: hashed },
      include: {
        admin: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            isActive: true,
          },
        },
      },
    });

    if (!session || session.expiresAt < new Date()) {
      // Clean up expired session if found
      if (session) {
        await prisma.adminSession.delete({ where: { id: session.id } }).catch(() => {});
      }
      res.status(401).json(errorResponse('Session has expired or was revoked. Please log in again.'));
      return;
    }

    if (!session.admin || !session.admin.isActive) {
      res.status(403).json(errorResponse('This administrator account has been deactivated. Contact super admin.'));
      return;
    }

    // Attach adminUser and session token
    req.adminUser = session.admin;
    req.sessionToken = token;
    next();
  } catch (error) {
    next(error);
  }
}

export function requireRole(allowedRoles: AdminRole[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.adminUser) {
      res.status(401).json(errorResponse('Authentication required.'));
      return;
    }

    if (!allowedRoles.includes(req.adminUser.role)) {
      res.status(403).json(errorResponse('Forbidden. You do not have sufficient permissions for this operation.'));
      return;
    }

    next();
  };
}
