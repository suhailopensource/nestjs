import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import * as bcrypt from 'bcryptjs';
import { UniqueConstraintError } from 'sequelize';
import { User } from '../database/models';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User) private readonly userModel: typeof User) {}

  async create(email: string, password: string) {
    const passwordHash = await bcrypt.hash(password, 10);
    try {
      return await this.userModel.create({
        email: email.toLowerCase(),
        passwordHash,
      } as any);
    } catch (e: unknown) {
      if (e instanceof UniqueConstraintError) {
        throw new ConflictException('Email already registered');
      }
      throw e;
    }
  }

  findByEmail(email: string) {
    return this.userModel.findOne({ where: { email: email.toLowerCase() } });
  }

  findById(id: string) {
    return this.userModel.findByPk(id);
  }

  sanitize(user: User) {
    return {
      id: user.id,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    };
  }
}
