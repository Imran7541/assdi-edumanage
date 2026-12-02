import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { RoleCode } from '@prisma/client';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('admin')
export class AdminController {
  constructor(private adminService: AdminService) {}

  @Roles(RoleCode.SUPER_ADMIN, RoleCode.COORDINATOR)
  @Get('courses')
  async listCourses() {
    return { success: true, data: await this.adminService.listCourses() };
  }

  @Roles(RoleCode.SUPER_ADMIN)
  @Post('courses')
  async createCourse(@Body() body: any) {
    return { success: true, data: await this.adminService.createCourse(body) };
  }

  @Roles(RoleCode.SUPER_ADMIN, RoleCode.COORDINATOR)
  @Get('batches')
  async listBatches(@Query('courseId') courseId?: string) {
    return { success: true, data: await this.adminService.listBatches(courseId) };
  }

  @Roles(RoleCode.SUPER_ADMIN, RoleCode.COORDINATOR)
  @Post('batches')
  async createBatch(@Body() body: any) {
    return { success: true, data: await this.adminService.createBatch(body) };
  }

  @Roles(RoleCode.SUPER_ADMIN, RoleCode.COORDINATOR)
  @Post('students/imports')
  async importStudents(@Body() body: { batchId: string; students: any[] }) {
    return this.adminService.importStudentsBulk(body.batchId, body.students);
  }

  @Roles(RoleCode.SUPER_ADMIN, RoleCode.COORDINATOR)
  @Post('students/:id/transfer')
  async transferStudent(
    @Param('id') studentId: string,
    @CurrentUser() user: any,
    @Body() body: { fromBatchId: string; toBatchId: string },
  ) {
    return this.adminService.transferStudent(studentId, body.fromBatchId, body.toBatchId, user.sub);
  }

  @Roles(RoleCode.SUPER_ADMIN)
  @Get('audit-logs')
  async getAuditLogs() {
    return { success: true, data: await this.adminService.getAuditLogs() };
  }
}
