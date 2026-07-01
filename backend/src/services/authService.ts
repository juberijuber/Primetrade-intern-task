import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Role, User } from '@prisma/client';
import { UserRepository } from '../repositories/userRepository';
import { env } from '../config/env';
import { BadRequestError, UnauthorizedError } from '../utils/errors';

export class AuthService {
  private userRepository = new UserRepository();

  private generateAccessToken(user: User): string {
    return jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      env.JWT_ACCESS_SECRET,
      { expiresIn: env.JWT_ACCESS_EXPIRY as any }
    );
  }

  private generateRefreshToken(user: User): string {
    return jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      env.JWT_REFRESH_SECRET,
      { expiresIn: env.JWT_REFRESH_EXPIRY as any }
    );
  }

  private formatUser(user: User) {
    const { password, refreshToken, ...userWithoutSecrets } = user;
    return userWithoutSecrets;
  }

  async register(data: any) {
    const existingUser = await this.userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new BadRequestError('Email is already registered');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(data.password, salt);

    const newUser = await this.userRepository.create({
      email: data.email,
      password: hashedPassword,
      name: data.name,
      role: data.role || Role.USER,
    });

    const accessToken = this.generateAccessToken(newUser);
    const refreshToken = this.generateRefreshToken(newUser);

    await this.userRepository.updateRefreshToken(newUser.id, refreshToken);

    return {
      user: this.formatUser(newUser),
      accessToken,
      refreshToken,
    };
  }

  async login(data: any) {
    const user = await this.userRepository.findByEmail(data.email);
    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(data.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const accessToken = this.generateAccessToken(user);
    const refreshToken = this.generateRefreshToken(user);

    await this.userRepository.updateRefreshToken(user.id, refreshToken);

    return {
      user: this.formatUser(user),
      accessToken,
      refreshToken,
    };
  }

  async logout(userId: string) {
    await this.userRepository.updateRefreshToken(userId, null);
    return { success: true };
  }

  async refresh(token: string) {
    try {
      const decoded = jwt.verify(token, env.JWT_REFRESH_SECRET) as any;
      const user = await this.userRepository.findById(decoded.id);

      if (!user || user.refreshToken !== token) {
        throw new UnauthorizedError('Session expired. Please log in again.');
      }

      const accessToken = this.generateAccessToken(user);
      const newRefreshToken = this.generateRefreshToken(user);

      await this.userRepository.updateRefreshToken(user.id, newRefreshToken);

      return {
        accessToken,
        refreshToken: newRefreshToken,
        user: this.formatUser(user),
      };
    } catch (error) {
      throw new UnauthorizedError('Session expired. Please log in again.');
    }
  }

  async getProfile(userId: string) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new UnauthorizedError('User profile not found');
    }
    return this.formatUser(user);
  }
}
export { AuthService as authService };
