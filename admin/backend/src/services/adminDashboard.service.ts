import { prisma } from '../config/database.js';

export async function getDashboardStats() {
  const [
    totalStudents,
    newStudents,
    totalDemos,
    newDemos,
    totalSchools,
    newSchools,
    totalContacts,
    newContacts,
    convertedStudents,
    convertedSchools,
    pendingFollowUps,
  ] = await Promise.all([
    prisma.studentInquiry.count({ where: { isDeleted: false } }),
    prisma.studentInquiry.count({ where: { isDeleted: false, status: 'NEW' } }),
    prisma.demoRequest.count({ where: { isDeleted: false } }),
    prisma.demoRequest.count({ where: { isDeleted: false, status: 'NEW' } }),
    prisma.schoolInquiry.count({ where: { isDeleted: false } }),
    prisma.schoolInquiry.count({ where: { isDeleted: false, status: 'NEW' } }),
    prisma.contactMessage.count({ where: { isDeleted: false } }),
    prisma.contactMessage.count({ where: { isDeleted: false, status: 'NEW' } }),
    prisma.studentInquiry.count({ where: { isDeleted: false, status: 'CONVERTED' } }),
    prisma.schoolInquiry.count({ where: { isDeleted: false, status: 'CONVERTED' } }),
    prisma.inquiryFollowUp.count({ where: { status: 'PENDING' } }),
  ]);

  const todayStr = new Date().toISOString().split('T')[0];

  const [followUpsToday, followUpsOverdue] = await Promise.all([
    prisma.inquiryFollowUp.count({
      where: {
        status: 'PENDING',
        followUpDate: todayStr,
      },
    }),
    prisma.inquiryFollowUp.count({
      where: {
        status: 'PENDING',
        followUpDate: { lt: todayStr },
      },
    }),
  ]);

  const totalInquiries = totalStudents + totalDemos + totalSchools + totalContacts;
  const totalNew = newStudents + newDemos + newSchools + newContacts;
  const totalConverted = convertedStudents + convertedSchools;

  return {
    overview: {
      totalInquiries,
      newInquiries: totalNew,
      totalConverted,
      pendingFollowUps,
      followUpsToday,
      followUpsOverdue,
    },
    students: {
      total: totalStudents,
      new: newStudents,
      converted: convertedStudents,
    },
    demos: {
      total: totalDemos,
      new: newDemos,
    },
    schools: {
      total: totalSchools,
      new: newSchools,
      converted: convertedSchools,
    },
    contacts: {
      total: totalContacts,
      new: newContacts,
    },
  };
}

export async function getRecentInquiries(limit = 10) {
  const [students, demos, schools, contacts] = await Promise.all([
    prisma.studentInquiry.findMany({
      where: { isDeleted: false },
      orderBy: { createdAt: 'desc' },
      take: limit,
      select: {
        id: true,
        studentName: true,
        parentName: true,
        email: true,
        phone: true,
        interestedProgram: true,
        studentClass: true,
        status: true,
        createdAt: true,
      },
    }),
    prisma.demoRequest.findMany({
      where: { isDeleted: false },
      orderBy: { createdAt: 'desc' },
      take: limit,
      select: {
        id: true,
        studentName: true,
        parentName: true,
        email: true,
        phone: true,
        interestedProgram: true,
        studentClass: true,
        status: true,
        createdAt: true,
      },
    }),
    prisma.schoolInquiry.findMany({
      where: { isDeleted: false },
      orderBy: { createdAt: 'desc' },
      take: limit,
      select: {
        id: true,
        schoolName: true,
        contactPerson: true,
        email: true,
        phone: true,
        interestedIn: true,
        status: true,
        createdAt: true,
      },
    }),
    prisma.contactMessage.findMany({
      where: { isDeleted: false },
      orderBy: { createdAt: 'desc' },
      take: limit,
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        subject: true,
        status: true,
        createdAt: true,
      },
    }),
  ]);

  const normalized = [
    ...students.map((s) => ({
      id: s.id,
      name: `${s.studentName} (Parent: ${s.parentName})`,
      email: s.email,
      phone: s.phone,
      type: 'STUDENT',
      details: `${s.studentClass} • ${s.interestedProgram}`,
      status: s.status,
      createdAt: s.createdAt,
    })),
    ...demos.map((d) => ({
      id: d.id,
      name: `${d.studentName} (Parent: ${d.parentName})`,
      email: d.email,
      phone: d.phone,
      type: 'DEMO',
      details: `${d.studentClass} • ${d.interestedProgram}`,
      status: d.status,
      createdAt: d.createdAt,
    })),
    ...schools.map((sc) => ({
      id: sc.id,
      name: `${sc.schoolName} (${sc.contactPerson})`,
      email: sc.email,
      phone: sc.phone,
      type: 'SCHOOL',
      details: sc.interestedIn.join(', '),
      status: sc.status,
      createdAt: sc.createdAt,
    })),
    ...contacts.map((c) => ({
      id: c.id,
      name: c.name,
      email: c.email,
      phone: c.phone || 'N/A',
      type: 'CONTACT',
      details: c.subject || 'General Inquiry',
      status: c.status,
      createdAt: c.createdAt,
    })),
  ];

  // Sort unified list descending by createdAt
  normalized.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  return normalized.slice(0, limit);
}

export async function getDashboardAnalytics() {
  const [studentsByStatus, demosByStatus, schoolsByStatus, contactsByStatus] =
    await Promise.all([
      prisma.studentInquiry.groupBy({
        by: ['status'],
        where: { isDeleted: false },
        _count: { _all: true },
      }),
      prisma.demoRequest.groupBy({
        by: ['status'],
        where: { isDeleted: false },
        _count: { _all: true },
      }),
      prisma.schoolInquiry.groupBy({
        by: ['status'],
        where: { isDeleted: false },
        _count: { _all: true },
      }),
      prisma.contactMessage.groupBy({
        by: ['status'],
        where: { isDeleted: false },
        _count: { _all: true },
      }),
    ]);

  return {
    studentsByStatus: studentsByStatus.map((g) => ({ status: g.status, count: g._count._all })),
    demosByStatus: demosByStatus.map((g) => ({ status: g.status, count: g._count._all })),
    schoolsByStatus: schoolsByStatus.map((g) => ({ status: g.status, count: g._count._all })),
    contactsByStatus: contactsByStatus.map((g) => ({ status: g.status, count: g._count._all })),
  };
}
