import { Controller, Post, Body, Get, Param, Patch, Query, UseGuards } from '@nestjs/common';
import { FeedbackService } from './feedback.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { RoleCode, HelpRequestStatus } from '@prisma/client';
import { FeedbackSubmitSchema, HelpRequestUpdateSchema } from '@assdi/contracts';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class FeedbackController {
  constructor(private feedbackService: FeedbackService) {}

  @Roles(RoleCode.STUDENT)
  @Post('feedback')
  async submitFeedback(@CurrentUser() user: any, @Body() body: any) {
    const validated = FeedbackSubmitSchema.parse(body);
    return this.feedbackService.submitFeedback(user.studentProfileId, validated);
  }

  @Roles(RoleCode.TEACHER, RoleCode.COORDINATOR, RoleCode.SUPER_ADMIN)
  @Get('help-requests')
  async getHelpRequests(
    @CurrentUser() user: any,
    @Query('status') status?: HelpRequestStatus,
  ) {
    return this.feedbackService.getTeacherHelpQueue(user.teacherProfileId, status);
  }

  @Roles(RoleCode.TEACHER, RoleCode.COORDINATOR, RoleCode.SUPER_ADMIN)
  @Patch('help-requests/:id/status')
  async updateHelpRequest(
    @Param('id') helpRequestId: string,
    @CurrentUser() user: any,
    @Body() body: any,
  ) {
    const validated = HelpRequestUpdateSchema.parse(body);
    return this.feedbackService.updateHelpRequestStatus(helpRequestId, user.sub, validated);
  }

  @Roles(RoleCode.TEACHER, RoleCode.COORDINATOR, RoleCode.SUPER_ADMIN, RoleCode.OBSERVER)
  @Get('sessions/:id/feedback-summary')
  async getTopicAnalytics(@Param('id') sessionId: string) {
    return this.feedbackService.getTopicAnalytics(sessionId);
  }
}
