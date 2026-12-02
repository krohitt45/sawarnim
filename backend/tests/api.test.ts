import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { prisma } from '../src/config/database.js';

describe('Swarnim Inotecs REST API Suite', () => {
  const app = createApp();

  after(async () => {
    // Disconnect prisma after test run
    await prisma.$disconnect();
  });

  // 1. Health Endpoint Tests
  describe('GET /api/v1/health', () => {
    test('returns health status and metadata', async () => {
      const res = await request(app).get('/api/v1/health');
      assert.ok([200, 503].includes(res.status), `Unexpected status: ${res.status}`);
      assert.equal(typeof res.body.success, 'boolean');
      assert.ok(res.body.timestamp);
      if (res.status === 200) {
        assert.equal(res.body.data.service, 'Swarnim Inotecs API');
        assert.equal(res.body.data.version, '1.0.0');
        assert.ok(res.body.data.uptime >= 0);
      }
    });
  });

  // 2. Student Inquiry Tests
  describe('POST /api/v1/inquiries', () => {
    test('rejects payload with invalid email and invalid phone', async () => {
      const res = await request(app)
        .post('/api/v1/inquiries')
        .send({
          parentName: 'R', // too short (<2 chars)
          studentName: 'A', // too short (<2 chars)
          email: 'not-an-email',
          phone: '123', // invalid phone
          studentClass: 'Class 8',
          interestedProgram: 'Python Programming',
          consent: true,
        });

      assert.equal(res.status, 400);
      assert.equal(res.body.success, false);
      assert.ok(Array.isArray(res.body.errors));
      const fields = res.body.errors.map((e: any) => e.field);
      assert.ok(fields.includes('parentName'));
      assert.ok(fields.includes('studentName'));
      assert.ok(fields.includes('email'));
      assert.ok(fields.includes('phone'));
    });

    test('rejects payload when consent is false', async () => {
      const res = await request(app)
        .post('/api/v1/inquiries')
        .send({
          parentName: 'Rajesh Sharma',
          studentName: 'Aarav Sharma',
          email: 'rajesh.sharma@example.com',
          phone: '+919876543210',
          studentClass: 'Class 9',
          interestedProgram: 'Web Development',
          consent: false,
        });

      assert.equal(res.status, 400);
      assert.equal(res.body.success, false);
      const consentError = res.body.errors.find((e: any) => e.field === 'consent');
      assert.ok(consentError);
    });

    test('accepts valid inquiry and returns 201', async () => {
      const uniqueSuffix = Date.now();
      const res = await request(app)
        .post('/api/v1/inquiries')
        .send({
          parentName: 'Vikram Mehta',
          studentName: 'Rohan Mehta',
          email: `vikram.test.${uniqueSuffix}@example.com`,
          phone: '+91 98200 12345',
          studentClass: 'Class 10',
          interestedProgram: 'Robotics & Embedded Systems',
          learningMode: 'Hybrid (Online + Weekend Lab)',
          schoolName: 'Delhi Public School',
          city: 'Patna',
          message: 'Interested in robotics curriculum for my son.',
          consent: true,
        });

      assert.equal(res.status, 201);
      assert.equal(res.body.success, true);
      assert.ok(res.body.data.id);
      assert.equal(res.body.data.studentName, 'Rohan Mehta');
      assert.equal(res.body.data.interestedProgram, 'Robotics & Embedded Systems');
    });
  });

  // 3. Demo Request Tests
  describe('POST /api/v1/demo-requests', () => {
    test('rejects request with missing required fields', async () => {
      const res = await request(app)
        .post('/api/v1/demo-requests')
        .send({
          parentName: '',
          email: 'invalid-email',
        });

      assert.equal(res.status, 400);
      assert.equal(res.body.success, false);
    });

    test('accepts valid demo request and returns 201', async () => {
      const uniqueSuffix = Date.now();
      const res = await request(app)
        .post('/api/v1/demo-requests')
        .send({
          parentName: 'Sunita Verma',
          studentName: 'Ananya Verma',
          email: `sunita.test.${uniqueSuffix}@example.com`,
          phone: '+91-9876501234',
          studentClass: 'Class 7',
          city: 'Lucknow',
          interestedProgram: 'Coding & Logic Fundamentals',
          preferredMode: 'Online Interactive',
          preferredDay: 'Saturday',
          preferredTime: 'Evening (4 PM - 7 PM)',
          consent: true,
        });

      assert.equal(res.status, 201);
      assert.equal(res.body.success, true);
      assert.ok(res.body.data.id);
      assert.equal(res.body.data.studentName, 'Ananya Verma');
      assert.equal(res.body.data.status, 'NEW');
    });
  });

  // 4. School Inquiries Tests
  describe('POST /api/v1/school-inquiries', () => {
    test('rejects request with missing contact person or school name', async () => {
      const res = await request(app)
        .post('/api/v1/school-inquiries')
        .send({
          contactPerson: '',
          email: 'principal@school.edu',
        });

      assert.equal(res.status, 400);
      assert.equal(res.body.success, false);
    });

    test('accepts valid school inquiry and returns 201', async () => {
      const uniqueSuffix = Date.now();
      const res = await request(app)
        .post('/api/v1/school-inquiries')
        .send({
          contactPerson: 'Dr. Anand Kumar',
          schoolName: `St. Xavier High School ${uniqueSuffix}`,
          designation: 'Principal',
          email: `principal.${uniqueSuffix}@school.edu`,
          phone: '+91 9988776655',
          city: 'Ranchi',
          state: 'Jharkhand',
          interestedIn: ['Robotics Lab Setup', 'AI & Coding Curriculum for Classes 6-10'],
          classes: 'Classes 6-10',
          estimatedStudents: '250+ students',
          message: 'Looking to establish an Inotecs Technology Club starting next semester.',
          consent: true,
        });

      assert.equal(res.status, 201);
      assert.equal(res.body.success, true);
      assert.ok(res.body.data.id);
      assert.equal(res.body.data.contactPerson, 'Dr. Anand Kumar');
    });
  });

  // 5. Contact Message Tests
  describe('POST /api/v1/contact', () => {
    test('rejects message that is too short (< 10 chars)', async () => {
      const res = await request(app)
        .post('/api/v1/contact')
        .send({
          name: 'Rohit Kumar',
          email: 'rohit@example.com',
          message: 'Hi', // too short
        });

      assert.equal(res.status, 400);
      assert.equal(res.body.success, false);
      const msgError = res.body.errors.find((e: any) => e.field === 'message');
      assert.ok(msgError);
    });

    test('accepts valid contact message and returns 201', async () => {
      const uniqueSuffix = Date.now();
      const res = await request(app)
        .post('/api/v1/contact')
        .send({
          name: 'Meera Kapoor',
          email: `meera.${uniqueSuffix}@example.com`,
          phone: '+91 98111 22334',
          subject: 'Question regarding curriculum prerequisites',
          message: 'Can a Class 6 student with no prior coding experience join the IoT track?',
          consent: true,
        });

      assert.equal(res.status, 201);
      assert.equal(res.body.success, true);
      assert.ok(res.body.data.id);
      assert.equal(res.body.data.name, 'Meera Kapoor');
    });
  });

  // 6. 404 Route Test
  describe('404 Handler', () => {
    test('returns 404 for nonexistent route', async () => {
      const res = await request(app).get('/api/v1/nonexistent-endpoint');
      assert.equal(res.status, 404);
      assert.equal(res.body.success, false);
    });
  });

  // 7. Phase 10 Admin Authentication & CRM Suite
  describe('Admin Authentication & CRM Suite', () => {
    let adminToken: string;
    let studentId: string;

    test('rejects login with invalid password', async () => {
      const res = await request(app)
        .post('/api/v1/admin/auth/login')
        .send({
          email: 'admin@swarniminotecs.com',
          password: 'WrongPassword123!',
        });

      assert.equal(res.status, 401);
      assert.equal(res.body.success, false);
    });

    test('successfully authenticates admin with valid credentials', async () => {
      const res = await request(app)
        .post('/api/v1/admin/auth/login')
        .send({
          email: 'admin@swarniminotecs.com',
          password: 'SwarnimAdmin2026!',
        });

      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.ok(res.body.data.token);
      assert.equal(res.body.data.admin.email, 'admin@swarniminotecs.com');
      adminToken = res.body.data.token;
    });

    test('blocks access to protected admin route without token', async () => {
      const res = await request(app).get('/api/v1/admin/auth/me');
      assert.equal(res.status, 401);
      assert.equal(res.body.success, false);
    });

    test('permits access to protected admin route with Bearer token', async () => {
      const res = await request(app)
        .get('/api/v1/admin/auth/me')
        .set('Authorization', `Bearer ${adminToken}`);

      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.equal(res.body.data.email, 'admin@swarniminotecs.com');
      assert.equal(res.body.data.role, 'SUPER_ADMIN');
    });

    test('returns dashboard stats with real metrics', async () => {
      const res = await request(app)
        .get('/api/v1/admin/dashboard/stats')
        .set('Authorization', `Bearer ${adminToken}`);

      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.ok(res.body.data.overview);
      assert.equal(typeof res.body.data.overview.totalInquiries, 'number');
    });

    test('lists student inquiries with server-side pagination and filters', async () => {
      const res = await request(app)
        .get('/api/v1/admin/inquiries/students?page=1&limit=5')
        .set('Authorization', `Bearer ${adminToken}`);

      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.ok(Array.isArray(res.body.data.data));
      assert.ok(res.body.data.pagination);
      assert.equal(res.body.data.pagination.page, 1);
      assert.equal(res.body.data.pagination.limit, 5);

      if (res.body.data.data.length > 0) {
        studentId = res.body.data.data[0].id;
      }
    });

    test('updates student inquiry status to CONTACTED', async () => {
      if (!studentId) return;
      const res = await request(app)
        .patch(`/api/v1/admin/inquiries/students/${studentId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ status: 'CONTACTED' });

      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.equal(res.body.data.status, 'CONTACTED');
    });

    test('adds an internal note to an inquiry', async () => {
      if (!studentId) return;
      const res = await request(app)
        .post('/api/v1/admin/notes')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          inquiryType: 'STUDENT',
          inquiryId: studentId,
          note: 'Called parent today. They requested weekend cohort details.',
        });

      assert.equal(res.status, 201);
      assert.equal(res.body.success, true);
      assert.ok(res.body.data.id);
      assert.equal(res.body.data.inquiryId, studentId);
    });

    test('retrieves internal notes for an inquiry', async () => {
      if (!studentId) return;
      const res = await request(app)
        .get(`/api/v1/admin/notes/STUDENT/${studentId}`)
        .set('Authorization', `Bearer ${adminToken}`);

      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.ok(Array.isArray(res.body.data));
      assert.ok(res.body.data.length >= 1);
    });

    test('schedules and lists a follow-up reminder', async () => {
      if (!studentId) return;
      const followUpRes = await request(app)
        .post('/api/v1/admin/follow-ups')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          inquiryType: 'STUDENT',
          inquiryId: studentId,
          followUpDate: '2026-12-05',
          followUpTime: '15:30',
          notes: 'Discuss scholarship prerequisites with father.',
        });

      assert.equal(followUpRes.status, 201);
      assert.equal(followUpRes.body.success, true);
      assert.equal(followUpRes.body.data.status, 'PENDING');

      const listRes = await request(app)
        .get('/api/v1/admin/follow-ups?scope=all')
        .set('Authorization', `Bearer ${adminToken}`);

      assert.equal(listRes.status, 200);
      assert.ok(Array.isArray(listRes.body.data.data));
    });

    test('exports student inquiries as CSV', async () => {
      const res = await request(app)
        .get('/api/v1/admin/inquiries/students/export')
        .set('Authorization', `Bearer ${adminToken}`);

      assert.equal(res.status, 200);
      assert.ok(res.headers['content-type'].includes('text/csv'));
      assert.ok(res.text.includes('Student Name'));
    });

    test('successfully logs out and invalidates session token', async () => {
      const res = await request(app)
        .post('/api/v1/admin/auth/logout')
        .set('Authorization', `Bearer ${adminToken}`);

      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);

      // Verifying token is now rejected
      const meRes = await request(app)
        .get('/api/v1/admin/auth/me')
        .set('Authorization', `Bearer ${adminToken}`);

      assert.equal(meRes.status, 401);
    });
  });
});
