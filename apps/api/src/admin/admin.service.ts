import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as crypto from 'crypto';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async listCourses() {
    return this.prisma.course.findMany({
      include: {
        modules: { include: { topics: true } },
        batches: true,
      },
    });
  }

  async createCourse(data: { code: string; name: string; description?: string }) {
    return this.prisma.course.create({ data });
  }

  async listBatches(courseId?: string) {
    const where = courseId ? { courseId } : {};
    return this.prisma.batch.findMany({
      where,
      include: {
        course: true,
        teachers: {
          include: {
            teacher: { include: { user: { select: { fullName: true, loginId: true } } } },
          },
        },
        _count: { select: { enrollments: true, sessions: true } },
      },
    });
  }

  async createBatch(data: { courseId: string; code: string; name: string; startsOn: Date }) {
    return this.prisma.batch.create({
      data: {
        courseId: data.courseId,
        code: data.code,
        name: data.name,
        startsOn: new Date(data.startsOn),
      },
    });
  }

  async assignTeacherToBatch(batchId: string, teacherProfileId: string) {
    return this.prisma.batchTeacher.create({
      data: {
        batchId,
        teacherId: teacherProfileId,
      },
    });
  }

  async importStudentsBulk(
    batchId: string,
    students: Array<{ fullName: string; studentCode: string; registrationNo: string; phone?: string; email?: string }>,
  ) {
    const batch = await this.prisma.batch.findUnique({ where: { id: batchId } });
    if (!batch) {
      throw new NotFoundException('Batch not found');
    }

    const results = [];
    const studentRole = await this.prisma.role.findUnique({ where: { code: 'STUDENT' } });

    for (const s of students) {
      const defaultPassword = crypto.createHash('sha256').update('Student@1234').digest('hex');

      // Create or update user
      const user = await this.prisma.user.upsert({
        where: { loginId: s.studentCode },
        update: { fullName: s.fullName, phone: s.phone, email: s.email },
        create: {
          loginId: s.studentCode,
          fullName: s.fullName,
          phone: s.phone,
          email: s.email,
          passwordHash: defaultPassword,
          locale: 'bn',
        },
      });

      if (studentRole) {
        await this.prisma.userRole.upsert({
          where: {
            userId_roleId_scopeType_scopeId: {
              userId: user.id,
              roleId: studentRole.id,
              scopeType: 'BATCH',
              scopeId: batchId,
            },
          },
          update: {},
          create: {
            userId: user.id,
            roleId: studentRole.id,
            scopeType: 'BATCH',
            scopeId: batchId,
          },
        });
      }

      // Create Student Profile
      const profile = await this.prisma.studentProfile.upsert({
        where: { userId: user.id },
        update: { studentCode: s.studentCode, registrationNo: s.registrationNo },
        create: {
          userId: user.id,
          studentCode: s.studentCode,
          registrationNo: s.registrationNo,
        },
      });

      // Enroll in Batch
      await this.prisma.enrollment.upsert({
        where: {
          batchId_studentId: {
            batchId,
            studentId: profile.id,
          },
        },
        update: { status: 'ACTIVE' },
        create: {
          batchId,
          studentId: profile.id,
          status: 'ACTIVE',
        },
      });

      results.push({ studentCode: s.studentCode, fullName: s.fullName, status: 'IMPORTED' });
    }

    return {
      success: true,
      count: results.length,
      data: results,
    };
  }

  async transferStudent(studentProfileId: string, currentBatchId: string, targetBatchId: string, actorUserId: string) {
    return this.prisma.$transaction(async (tx) => {
      // 1. Mark previous enrollment as TRANSFERRED
      await tx.enrollment.update({
        where: {
          batchId_studentId: {
            batchId: currentBatchId,
            studentId: studentProfileId,
          },
        },
        data: {
          status: 'TRANSFERRED',
          leftAt: new Date(),
        },
      });

      // 2. Create new enrollment in target batch
      const newEnrollment = await tx.enrollment.create({
        data: {
          batchId: targetBatchId,
          studentId: studentProfileId,
          status: 'ACTIVE',
        },
      });

      // 3. Log audit event
      await tx.auditLog.create({
        data: {
          actorUserId,
          action: 'STUDENT_BATCH_TRANSFER',
          entityType: 'ENROLLMENT',
          entityId: newEnrollment.id,
          afterJson: { studentProfileId, fromBatchId: currentBatchId, toBatchId: targetBatchId },
        },
      });

      return {
        success: true,
        message: 'Student transferred with historic attendance/feedback preserved',
        data: newEnrollment,
      };
    });
  }

  async getAuditLogs() {
    return this.prisma.auditLog.findMany({
      take: 100,
      orderBy: { createdAt: 'desc' },
      include: {
        actor: { select: { fullName: true, loginId: true } },
      },
    });
  }
}
