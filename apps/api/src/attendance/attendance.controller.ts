import { Controller, Post, Body, Get, Param, UseGuards } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { RoleCode } from '@prisma/client';
import { QrChallengeGenerateSchema, QrVerifySchema, AttendanceCorrectionSchema } from '@assdi/contracts';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class AttendanceController {
  constructor(private attendanceService: AttendanceService) {}

  @Roles(RoleCode.TEACHER, RoleCode.SUPER_ADMIN)
  @Post('sessions/:id/qr-challenges')
  async generateQrChallenge(
    @Param('id') sessionId: string,
    @CurrentUser() user: any,
    @Body() body: any,
  ) {
    const validated = QrChallengeGenerateSchema.parse({ ...body, sessionId });
    return this.attendanceService.generateQrChallenge(
      sessionId,
      user.teacherProfileId,
      validated.validitySeconds,
    );
  }

  @Roles(RoleCode.STUDENT)
  @Post('attendance/qr/verify')
  async verifyQrCheckIn(@CurrentUser() user: any, @Body() body: any) {
    const validated = QrVerifySchema.parse(body);
    return this.attendanceService.verifyQrCheckIn(user.studentProfileId, validated);
  }

  @Roles(RoleCode.TEACHER, RoleCode.COORDINATOR, RoleCode.SUPER_ADMIN)
  @Post('attendance/manual')
  async manualAttendance(@CurrentUser() user: any, @Body() body: any) {
    const validated = AttendanceCorrectionSchema.parse(body);
    return this.attendanceService.recordManualCorrection(user.sub, validated);
  }

  @Roles(RoleCode.TEACHER, RoleCode.COORDINATOR, RoleCode.SUPER_ADMIN, RoleCode.OBSERVER)
  @Get('sessions/:id/attendance')
  async getSessionAttendance(@Param('id') sessionId: string) {
    return this.attendanceService.getSessionAttendance(sessionId);
  }
}
