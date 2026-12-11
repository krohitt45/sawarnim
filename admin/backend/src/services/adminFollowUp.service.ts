import { prisma } from '../config/database.js';
import type { InquiryType, FollowUpStatus, Prisma } from '@prisma/client';

export interface FollowUpQueryParams {
  scope?: 'today' | 'overdue' | 'upcoming' | 'all';
  status?: FollowUpStatus;
  page?: number;
  limit?: number;
}

export async function getFollowUps(params: FollowUpQueryParams) {
  const page = Math.max(1, Number(params.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(params.limit) || 20));
  const skip = (page - 1) * limit;

  const todayStr = new Date().toISOString().split('T')[0];
  const where: Prisma.InquiryFollowUpWhereInput = {};

  if (params.status) {
    where.status = params.status;
  }

  if (params.scope === 'today') {
    where.followUpDate = todayStr;
    where.status = 'PENDING';
  } else if (params.scope === 'overdue') {
    where.followUpDate = { lt: todayStr };
    where.status = 'PENDING';
  } else if (params.scope === 'upcoming') {
    where.followUpDate = { gt: todayStr };
    where.status = 'PENDING';
  }

  const [total, data] = await Promise.all([
    prisma.inquiryFollowUp.count({ where }),
    prisma.inquiryFollowUp.findMany({
      where,
      skip,
      take: limit,
      orderBy: [{ followUpDate: 'asc' }, { followUpTime: 'asc' }],
      include: {
        assignedAdmin: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
    }),
  ]);

  return {
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function createFollowUp(data: {
  inquiryType: InquiryType;
  inquiryId: string;
  assignedAdminId?: string;
  followUpDate: string;
  followUpTime?: string;
  notes?: string;
  creatorAdminId: string;
}) {
  const followUp = await prisma.inquiryFollowUp.create({
    data: {
      inquiryType: data.inquiryType,
      inquiryId: data.inquiryId,
      assignedAdminId: data.assignedAdminId || data.creatorAdminId,
      followUpDate: data.followUpDate,
      followUpTime: data.followUpTime || null,
      notes: data.notes || null,
      status: 'PENDING',
    },
    include: {
      assignedAdmin: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },
    },
  });

  await prisma.adminAuditLog.create({
    data: {
      adminId: data.creatorAdminId,
      action: 'SCHEDULE_FOLLOW_UP',
      entityType: data.inquiryType,
      entityId: data.inquiryId,
      metadata: { followUpId: followUp.id, date: data.followUpDate },
    },
  });

  return followUp;
}

export async function updateFollowUp(
  id: string,
  data: {
    status?: FollowUpStatus;
    notes?: string;
    followUpDate?: string;
    followUpTime?: string;
  },
  adminId: string,
) {
  const existing = await prisma.inquiryFollowUp.findUnique({ where: { id } });
  if (!existing) throw { status: 404, message: 'Follow-up not found.' };

  const updated = await prisma.inquiryFollowUp.update({
    where: { id },
    data: {
      ...(data.status && { status: data.status }),
      ...(data.notes !== undefined && { notes: data.notes }),
      ...(data.followUpDate && { followUpDate: data.followUpDate }),
      ...(data.followUpTime !== undefined && { followUpTime: data.followUpTime }),
    },
    include: {
      assignedAdmin: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },
    },
  });

  await prisma.adminAuditLog.create({
    data: {
      adminId,
      action: 'UPDATE_FOLLOW_UP',
      entityType: existing.inquiryType,
      entityId: existing.inquiryId,
      metadata: { followUpId: id, status: data.status },
    },
  });

  return updated;
}
