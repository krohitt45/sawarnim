import { prisma } from '../config/database.js';
import type { InquiryType } from '@prisma/client';

export async function addInquiryNote(data: {
  inquiryType: InquiryType;
  inquiryId: string;
  adminId: string;
  note: string;
}) {
  const newNote = await prisma.inquiryNote.create({
    data: {
      inquiryType: data.inquiryType,
      inquiryId: data.inquiryId,
      adminId: data.adminId,
      note: data.note.trim(),
    },
    include: {
      admin: {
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
      adminId: data.adminId,
      action: 'ADD_NOTE',
      entityType: data.inquiryType,
      entityId: data.inquiryId,
    },
  });

  return newNote;
}

export async function getInquiryNotes(inquiryType: InquiryType, inquiryId: string) {
  return prisma.inquiryNote.findMany({
    where: { inquiryType, inquiryId },
    orderBy: { createdAt: 'desc' },
    include: {
      admin: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },
    },
  });
}

export async function deleteInquiryNote(noteId: string, adminId: string, role: string) {
  const note = await prisma.inquiryNote.findUnique({
    where: { id: noteId },
  });

  if (!note) {
    throw { status: 404, message: 'Note not found.' };
  }

  // Only the creator or SUPER_ADMIN can delete notes
  if (note.adminId !== adminId && role !== 'SUPER_ADMIN') {
    throw { status: 403, message: 'You are not authorized to delete this note.' };
  }

  await prisma.inquiryNote.delete({
    where: { id: noteId },
  });

  await prisma.adminAuditLog.create({
    data: {
      adminId,
      action: 'DELETE_NOTE',
      entityType: note.inquiryType,
      entityId: note.inquiryId,
      metadata: { noteId },
    },
  });

  return { message: 'Note deleted successfully.' };
}
