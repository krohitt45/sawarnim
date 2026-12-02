import { prisma } from '../config/database.js';
import { hashPassword } from '../utils/auth.js';
import { logger } from '../utils/logger.js';
import type { AdminRole } from '@prisma/client';

async function main() {
  const args = process.argv.slice(2);

  let name = args[0] || process.env.INITIAL_ADMIN_NAME;
  let email = args[1] || process.env.INITIAL_ADMIN_EMAIL;
  let password = args[2] || process.env.INITIAL_ADMIN_PASSWORD;
  let role: AdminRole = (args[3] as AdminRole) || 'SUPER_ADMIN';

  if (!name || !email || !password) {
    console.error('Usage: npm run admin:create "<name>" "<email>" "<password>" [SUPER_ADMIN|ADMIN|STAFF]');
    console.error('Or provide INITIAL_ADMIN_NAME, INITIAL_ADMIN_EMAIL, INITIAL_ADMIN_PASSWORD environment variables.');
    process.exit(1);
  }

  name = name.trim();
  email = email.trim().toLowerCase();

  // Validate email
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    console.error('Error: Invalid email format.');
    process.exit(1);
  }

  // Validate password strength
  if (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
    console.error('Error: Password must be at least 8 characters long and contain at least one uppercase letter and one number.');
    process.exit(1);
  }

  // Check if admin already exists
  const existing = await prisma.adminUser.findUnique({
    where: { email },
  });

  if (existing) {
    console.error(`Error: Administrator with email "${email}" already exists (Role: ${existing.role}, ID: ${existing.id}).`);
    process.exit(1);
  }

  const passwordHash = await hashPassword(password);

  const admin = await prisma.adminUser.create({
    data: {
      name,
      email,
      passwordHash,
      role,
      isActive: true,
    },
  });

  await prisma.adminAuditLog.create({
    data: {
      adminId: admin.id,
      action: 'ADMIN_CREATED_CLI',
      entityType: 'AdminUser',
      entityId: admin.id,
      metadata: { email: admin.email, role: admin.role },
    },
  });

  logger.info(`=======================================================`);
  logger.info(`✅ Administrator account created successfully!`);
  logger.info(`👤 Name:  ${admin.name}`);
  logger.info(`📧 Email: ${admin.email}`);
  logger.info(`🛡️ Role:  ${admin.role}`);
  logger.info(`🆔 ID:    ${admin.id}`);
  logger.info(`=======================================================`);

  await prisma.$disconnect();
}

main().catch(async (e) => {
  console.error('Failed to create admin:', e);
  await prisma.$disconnect();
  process.exit(1);
});
