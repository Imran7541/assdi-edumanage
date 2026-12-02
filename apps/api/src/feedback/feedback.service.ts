import { Injectable, BadRequestException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { FeedbackSubmitInput, HelpRequestUpdateInput, RatingScoreMap } from '@assdi/contracts';
import { HelpRequestStatus } from '@prisma/client';

@Injectable()
export class FeedbackService {
  constructor(private prisma: PrismaService) {}

  async submitFeedback(studentProfileId: string, input: FeedbackSubmitInput) {
    const { sessionId, topicId, rating, needsHelp, message } = input;

    const session = await this.prisma.classSession.findUnique({
      where: { id: sessionId },
    });

    if (!session) {
      throw new NotFoundException('Session not found');
    }

    const scorePercent = RatingScoreMap[rating] || 60;

    // Execute in transaction: feedback + auto help-request creation
    return this.prisma.$transaction(async (tx) => {
      // 1. Create or update feedback record
      const feedback = await tx.learningFeedback.upsert({
        where: {
          studentId_sessionId_topicId: {
            studentId: studentProfileId,
            sessionId,
            topicId,
          },
        },
        update: {
          rating,
          scorePercent,
          needsHelp,
          message,
          submittedAt: new Date(),
        },
        create: {
          studentId: studentProfileId,
          sessionId,
          topicId,
          rating,
          scorePercent,
          needsHelp,
          message,
        },
      });

      // 2. If student requested help, create HelpRequest in teacher's queue
      if (needsHelp) {
        await tx.helpRequest.upsert({
          where: { feedbackId: feedback.id },
          update: {
            status: HelpRequestStatus.PENDING,
            message: message || 'Student requested assistance during daily feedback.',
          },
          create: {
            feedbackId: feedback.id,
            studentId: studentProfileId,
            teacherId: session.teacherId,
            status: HelpRequestStatus.PENDING,
            message: message || 'Student requested assistance during daily feedback.',
          },
        });

        // Trigger Notification to Teacher
        const teacherProfile = await tx.teacherProfile.findUnique({
          where: { id: session.teacherId },
        });

        if (teacherProfile) {
          await tx.notification.create({
            data: {
              recipientId: teacherProfile.userId,
              type: 'NEW_HELP_REQUEST',
              title: 'New Student Assistance Request',
              body: `A student requested help on session: ${session.title}`,
              payloadJson: { feedbackId: feedback.id, sessionId },
            },
          });
        }
      }

      return {
        success: true,
        message: 'Feedback submitted successfully in 10-15s loop',
        data: feedback,
      };
    });
  }

  async getTeacherHelpQueue(teacherProfileId: string, status?: HelpRequestStatus) {
    const whereClause: any = { teacherId: teacherProfileId };
    if (status) {
      whereClause.status = status;
    }

    const requests = await this.prisma.helpRequest.findMany({
      where: whereClause,
      include: {
        student: {
          include: {
            user: { select: { fullName: true, loginId: true, phone: true } },
          },
        },
        feedback: {
          include: {
            session: { select: { title: true, startsAt: true } },
            topic: { select: { title: true } },
          },
        },
        events: {
          orderBy: { createdAt: 'desc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return {
      success: true,
      data: requests,
    };
  }

  async updateHelpRequestStatus(
    helpRequestId: string,
    actorUserId: string,
    input: HelpRequestUpdateInput,
  ) {
    const request = await this.prisma.helpRequest.findUnique({
      where: { id: helpRequestId },
      include: { student: true },
    });

    if (!request) {
      throw new NotFoundException('Help request not found');
    }

    const updated = await this.prisma.helpRequest.update({
      where: { id: helpRequestId },
      data: {
        status: input.status as HelpRequestStatus,
        resolvedAt: input.status === 'RESOLVED' ? new Date() : undefined,
      },
    });

    // Record Event
    await this.prisma.helpRequestEvent.create({
      data: {
        helpRequestId,
        actorUserId,
        eventType: `STATUS_${input.status}`,
        note: input.resolutionNote,
      },
    });

    // Notify student
    await this.prisma.notification.create({
      data: {
        recipientId: request.student.userId,
        type: 'HELP_RESPONSE',
        title: `Help Request ${input.status}`,
        body: input.resolutionNote || `Your instructor updated your assistance request status to ${input.status}`,
        payloadJson: { helpRequestId, status: input.status },
      },
    });

    return {
      success: true,
      data: updated,
    };
  }

  async getTopicAnalytics(sessionId: string) {
    const feedbacks = await this.prisma.learningFeedback.findMany({
      where: { sessionId },
      include: { topic: true },
    });

    const total = feedbacks.length;
    if (total === 0) {
      return {
        success: true,
        data: {
          totalFeedback: 0,
          averageRating: 0,
          distribution: { '0-40%': 0, '41-60%': 0, '61-80%': 0, '81-100%': 0 },
        },
      };
    }

    const sumRating = feedbacks.reduce((acc, f) => acc + f.rating, 0);
    const avg = sumRating / total;

    const distribution = {
      '0-40%': feedbacks.filter((f) => f.scorePercent <= 40).length,
      '41-60%': feedbacks.filter((f) => f.scorePercent > 40 && f.scorePercent <= 60).length,
      '61-80%': feedbacks.filter((f) => f.scorePercent > 60 && f.scorePercent <= 80).length,
      '81-100%': feedbacks.filter((f) => f.scorePercent > 80).length,
    };

    return {
      success: true,
      data: {
        totalFeedback: total,
        averageRating: Number(avg.toFixed(2)),
        distribution,
      },
    };
  }
}
