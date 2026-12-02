import type { Request, Response, NextFunction } from 'express';
import {
  loginAdmin,
  logoutAdmin,
  getAdminProfile,
  updateAdminProfile,
  changeAdminPassword,
} from '../services/adminAuth.service.js';
import { env } from '../config/env.js';
import { successResponse } from '../utils/apiResponse.js';

export async function handleAdminLogin(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const result = await loginAdmin(req.body);

    res.cookie(env.ADMIN_COOKIE_NAME, result.token, {
      httpOnly: true,
      secure: env.isProduction,
      sameSite: env.isProduction ? 'none' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/',
    });

    res.status(200).json(successResponse('Logged in successfully.', result));
  } catch (error) {
    next(error);
  }
}

export async function handleAdminLogout(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (req.sessionToken) {
      await logoutAdmin(req.sessionToken);
    }
    res.clearCookie(env.ADMIN_COOKIE_NAME, {
      path: '/',
      httpOnly: true,
      secure: env.isProduction,
      sameSite: env.isProduction ? 'none' : 'lax',
    });
    res.status(200).json(successResponse('Logged out successfully.'));
  } catch (error) {
    next(error);
  }
}

export async function handleGetAdminMe(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const admin = await getAdminProfile(req.adminUser!.id);
    res.status(200).json(successResponse('Profile retrieved.', admin));
  } catch (error) {
    next(error);
  }
}

export async function handleUpdateAdminProfile(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const updated = await updateAdminProfile(req.adminUser!.id, req.body.name);
    res.status(200).json(successResponse('Profile updated successfully.', updated));
  } catch (error) {
    next(error);
  }
}

export async function handleChangeAdminPassword(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const result = await changeAdminPassword(req.adminUser!.id, req.body);
    res.clearCookie(env.ADMIN_COOKIE_NAME, { path: '/' });
    res.status(200).json(successResponse(result.message));
  } catch (error) {
    next(error);
  }
}
