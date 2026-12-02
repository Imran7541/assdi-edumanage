import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginInput } from '@assdi/contracts';
import * as crypto from 'crypto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async validateUser(loginInput: LoginInput) {
    const hashedPassword = crypto.createHash('sha256').update(loginInput.password).digest('hex');

    const user = await this.prisma.user.findFirst({
      where: {
        OR: [
          { loginId: loginInput.loginId },
          { email: loginInput.loginId },
          { studentProfile: { studentCode: loginInput.loginId } },
          { studentProfile: { registrationNo: loginInput.loginId } },
        ],
      },
      include: {
        roles: {
          include: {
            role: true,
          },
        },
        studentProfile: true,
        teacherProfile: true,
      },
    });

    if (!user || user.passwordHash !== hashedPassword) {
      throw new UnauthorizedException('Invalid login credentials');
    }

    if (user.status !== 'ACTIVE') {
      throw new UnauthorizedException('Account is not active. Please contact administrator.');
    }

    return user;
  }

  async login(loginInput: LoginInput) {
    const user = await this.validateUser(loginInput);

    const roles = user.roles.map((ur) => ({
      code: ur.role.code,
      scopeType: ur.scopeType,
      scopeId: ur.scopeId,
    }));

    const payload = {
      sub: user.id,
      loginId: user.loginId,
      fullName: user.fullName,
      email: user.email,
      roles: roles,
      studentProfileId: user.studentProfile?.id,
      teacherProfileId: user.teacherProfile?.id,
    };

    const token = this.jwtService.sign(payload);

    return {
      success: true,
      data: {
        accessToken: token,
        user: {
          id: user.id,
          loginId: user.loginId,
          fullName: user.fullName,
          email: user.email,
          roles: roles,
          locale: user.locale,
          studentProfile: user.studentProfile,
          teacherProfile: user.teacherProfile,
        },
      },
    };
  }
}
