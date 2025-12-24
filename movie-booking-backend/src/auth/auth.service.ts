import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(email: string, password: string) {
    const user = await this.usersService.create(email, password);
    const accessToken = await this.sign(user.id, user.email, user.role);
    return { user: this.usersService.sanitize(user), accessToken };
  }

  async login(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const accessToken = await this.sign(user.id, user.email, user.role);
    return { user: this.usersService.sanitize(user), accessToken };
  }

  private async sign(userId: string, email: string, role: 'USER' | 'ADMIN') {
    return this.jwtService.signAsync({ sub: userId, email, role });
  }
}
