import { prisma } from '../config/database.js';
import {
  comparePassword,
  generateAdminToken,
  hashPassword,
  hashToken,
} from '../utils/auth.js';
import type { AdminLoginInput, AdminChangePasswordInput } from '../schemas/auth.schema.js';

export async function loginAdmin(input: AdminLoginInput) {
  const admin = await prisma.adminUser.findUnique({
    where: { email: input.email.toLowerCase().trim() },
  });

  if (!admin || !admin.isActive) {
    throw { status: 401, message: 'Invalid email or password.' };
  }

  const isValidPassword = await comparePassword(input.password, admin.passwordHash);
  if (!isValidPassword) {
    throw { status: 401, message: 'Invalid email or password.' };
  }

  // Update last login
  await prisma.adminUser.update({
    where: { id: admin.id },
    data: { lastLoginAt: new Date() },
  });

  // Generate token and create session in DB
  const token = generateAdminToken({
    adminId: admin.id,
    email: admin.email,
    role: admin.role,
  });

  const tokenHashed = hashToken(token);
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

  await prisma.adminSession.create({
    data: {
      adminId: admin.id,
      tokenHash: tokenHashed,
      expiresAt,
    },
  });

  // Log audit
  await prisma.adminAuditLog.create({
    data: {
      adminId: admin.id,
      action: 'ADMIN_LOGIN',
      entityType: 'AdminUser',
      entityId: admin.id,
    },
  });

  return {
    token,
    admin: {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      lastLoginAt: admin.lastLoginAt,
    },
  };
}

export async function logoutAdmin(token: string) {
  const tokenHashed = hashToken(token);
  await prisma.adminSession.deleteMany({
    where: { tokenHash: tokenHashed },
  });
}

export async function getAdminProfile(adminId: string) {
  const admin = await prisma.adminUser.findUnique({
    where: { id: adminId },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isActive: true,
      lastLoginAt: true,
      createdAt: true,
    },
  });

  if (!admin) {
    throw { status: 404, message: 'Admin account not found.' };
  }

  return admin;
}

export async function updateAdminProfile(adminId: string, name: string) {
  const updated = await prisma.adminUser.update({
    where: { id: adminId },
    data: { name: name.trim() },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      lastLoginAt: true,
      createdAt: true,
    },
  });

  await prisma.adminAuditLog.create({
    data: {
      adminId,
      action: 'PROFILE_UPDATED',
      entityType: 'AdminUser',
      entityId: adminId,
      metadata: { name: updated.name },
    },
  });

  return updated;
}

export async function changeAdminPassword(adminId: string, input: AdminChangePasswordInput) {
  const admin = await prisma.adminUser.findUnique({
    where: { id: adminId },
  });

  if (!admin) {
    throw { status: 404, message: 'Admin account not found.' };
  }

  const matches = await comparePassword(input.currentPassword, admin.passwordHash);
  if (!matches) {
    throw { status: 400, message: 'Current password does not match.' };
  }

  const newHash = await hashPassword(input.newPassword);

  await prisma.adminUser.update({
    where: { id: adminId },
    data: { passwordHash: newHash },
  });

  // Delete all existing sessions to enforce re-login
  await prisma.adminSession.deleteMany({
    where: { adminId },
  });

  await prisma.adminAuditLog.create({
    data: {
      adminId,
      action: 'PASSWORD_CHANGED',
      entityType: 'AdminUser',
      entityId: adminId,
    },
  });

  return { message: 'Password updated successfully. Please log in with your new password.' };
}
