import { Injectable, BadRequestException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { QrChallengeGenerateInput, QrVerifyInput, AttendanceCorrectionInput } from '@assdi/contracts';
import { AttendanceStatus, AttendanceSource } from '@prisma/client';
import * as crypto from 'crypto';

@Injectable()
export class AttendanceService {
  constructor(private prisma: PrismaService) {}

  async generateQrChallenge(sessionId: string, teacherProfileId: string, validitySeconds = 60) {
    const session = await this.prisma.classSession.findUnique({
      where: { id: sessionId },
    });

    if (!session) {
      throw new NotFoundException('Class session not found');
    }

    if (session.teacherId !== teacherProfileId) {
      throw new ForbiddenException('Only assigned teacher can issue attendance QR challenge');
    }

    // Generate random secure token & hash
    const rawToken = crypto.randomBytes(32).toString('hex');
    const tokenHash = crypto.createHash('sha256').update(`${sessionId}:${rawToken}`).digest('hex');

    const expiresAt = new Date(Date.now() + validitySeconds * 1000);

    const challenge = await this.prisma.qrAttendanceChallenge.create({
      data: {
        sessionId,
        tokenHash,
        issuedBy: teacherProfileId,
        expiresAt,
      },
    });

    return {
      success: true,
      data: {
        challengeId: challenge.id,
        sessionId,
        qrTokenPayload: JSON.stringify({ sessionId, tokenHash }),
        expiresAt,
        validitySeconds,
      },
    };
  }

  async verifyQrCheckIn(studentProfileId: string, input: QrVerifyInput) {
    const { sessionId, tokenHash } = input;

    // 1. Verify Challenge Validity
    const challenge = await this.prisma.qrAttendanceChallenge.findUnique({
      where: { tokenHash },
    });

    if (!challenge || challenge.sessionId !== sessionId) {
      throw new BadRequestException('Invalid or unrecognized QR attendance token');
    }

    if (challenge.revokedAt || new Date() > challenge.expiresAt) {
      throw new BadRequestException('QR attendance code has expired. Please ask teacher to refresh');
    }

    // 2. Verify Session & Student Enrollment
    const session = await this.prisma.classSession.findUnique({
      where: { id: sessionId },
      include: { batch: true },
    });

    if (!session) {
      throw new NotFoundException('Session not found');
    }

    const enrollment = await this.prisma.enrollment.findUnique({
      where: {
        batchId_studentId: {
          batchId: session.batchId,
          studentId: studentProfileId,
        },
      },
    });

    if (!enrollment || enrollment.status !== 'ACTIVE') {
      throw new ForbiddenException('Student is not actively enrolled in this batch');
    }

    // 3. Duplicate Attendance Check
    const existingRecord = await this.prisma.attendanceRecord.findUnique({
      where: {
        sessionId_studentId: {
          sessionId,
          studentId: studentProfileId,
        },
      },
    });

    if (existingRecord) {
      return {
        success: true,
        message: 'Attendance already recorded for this session',
        data: existingRecord,
      };
    }

    // Check Late Window (if scan is > 15 mins after class start)
    const isLate = Date.now() - new Date(session.startsAt).getTime() > 15 * 60 * 1000;
    const status: AttendanceStatus = isLate ? AttendanceStatus.LATE : AttendanceStatus.PRESENT;

    const record = await this.prisma.attendanceRecord.create({
      data: {
        sessionId,
        studentId: studentProfileId,
        status,
        source: AttendanceSource.QR_SCAN,
      },
    });

    return {
      success: true,
      message: isLate ? 'Attendance recorded (Marked Late)' : 'Attendance recorded successfully',
      data: record,
    };
  }

  async recordManualCorrection(actorUserId: string, input: AttendanceCorrectionInput) {
    const record = await this.prisma.attendanceRecord.upsert({
      where: {
        sessionId_studentId: {
          sessionId: input.sessionId,
          studentId: input.studentId,
        },
      },
      update: {
        status: input.status as AttendanceStatus,
        source: AttendanceSource.TEACHER_MANUAL,
        markedByUserId: actorUserId,
        correctionReason: input.reason,
      },
      create: {
        sessionId: input.sessionId,
        studentId: input.studentId,
        status: input.status as AttendanceStatus,
        source: AttendanceSource.TEACHER_MANUAL,
        markedByUserId: actorUserId,
        correctionReason: input.reason,
      },
    });

    // Write audit log
    await this.prisma.auditLog.create({
      data: {
        actorUserId,
        action: 'ATTENDANCE_CORRECTION',
        entityType: 'ATTENDANCE_RECORD',
        entityId: record.id,
        afterJson: record as any,
      },
    });

    return {
      success: true,
      data: record,
    };
  }

  async getSessionAttendance(sessionId: string) {
    const records = await this.prisma.attendanceRecord.findMany({
      where: { sessionId },
      include: {
        student: {
          include: {
            user: {
              select: { fullName: true, loginId: true },
            },
          },
        },
      },
    });

    const summary = {
      total: records.length,
      present: records.filter((r) => r.status === AttendanceStatus.PRESENT).length,
      late: records.filter((r) => r.status === AttendanceStatus.LATE).length,
      absent: records.filter((r) => r.status === AttendanceStatus.ABSENT).length,
      approvedLeave: records.filter((r) => r.status === AttendanceStatus.APPROVED_LEAVE).length,
    };

    return {
      success: true,
      data: {
        summary,
        records,
      },
    };
  }
}
