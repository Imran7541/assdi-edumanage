import { PrismaClient, RoleCode, UserStatus } from '@prisma/client';
import * as crypto from 'crypto';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding ASSDI initial roles and master data...');

  // 1. Roles
  const roles = [
    { code: RoleCode.SUPER_ADMIN, name: 'Super Admin', description: 'Complete system control' },
    { code: RoleCode.COORDINATOR, name: 'Course Coordinator', description: 'Course and batch management' },
    { code: RoleCode.TEACHER, name: 'Teacher', description: 'Assigned batch instructor' },
    { code: RoleCode.STUDENT, name: 'Student', description: 'Enrolled learner' },
    { code: RoleCode.OBSERVER, name: 'Management / Observer', description: 'Read-only aggregate analytics' },
  ];

  for (const role of roles) {
    await prisma.role.upsert({
      where: { code: role.code },
      update: { name: role.name, description: role.description },
      create: role,
    });
  }

  // 2. Super Admin User
  const adminPasswordHash = crypto.createHash('sha256').update('Admin@ASSDI2026').digest('hex');
  const superAdmin = await prisma.user.upsert({
    where: { loginId: 'admin' },
    update: {},
    create: {
      loginId: 'admin',
      fullName: 'ASSDI Chief Administrator',
      email: 'admin@assdi.org',
      passwordHash: adminPasswordHash,
      status: UserStatus.ACTIVE,
      locale: 'bn',
    },
  });

  const superAdminRole = await prisma.role.findUnique({ where: { code: RoleCode.SUPER_ADMIN } });
  if (superAdminRole) {
    await prisma.userRole.upsert({
      where: {
        userId_roleId_scopeType_scopeId: {
          userId: superAdmin.id,
          roleId: superAdminRole.id,
          scopeType: 'SYSTEM',
          scopeId: 'ALL',
        },
      },
      update: {},
      create: {
        userId: superAdmin.id,
        roleId: superAdminRole.id,
        scopeType: 'SYSTEM',
        scopeId: 'ALL',
      },
    });
  }

  // 3. Initial SBMC Course
  const sbmcCourse = await prisma.course.upsert({
    where: { code: 'SBMC' },
    update: {},
    create: {
      code: 'SBMC',
      name: 'Small Business Management Course',
      description: 'As-Sunnah Skill Development Institute flagship practical business management program',
      status: 'ACTIVE',
    },
  });

  console.log('Seed completed successfully for ASSDI.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
