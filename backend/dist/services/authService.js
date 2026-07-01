"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = exports.AuthService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const client_1 = require("@prisma/client");
const userRepository_1 = require("../repositories/userRepository");
const env_1 = require("../config/env");
const errors_1 = require("../utils/errors");
class AuthService {
    userRepository = new userRepository_1.UserRepository();
    generateAccessToken(user) {
        return jsonwebtoken_1.default.sign({ id: user.id, email: user.email, role: user.role }, env_1.env.JWT_ACCESS_SECRET, { expiresIn: env_1.env.JWT_ACCESS_EXPIRY });
    }
    generateRefreshToken(user) {
        return jsonwebtoken_1.default.sign({ id: user.id, email: user.email, role: user.role }, env_1.env.JWT_REFRESH_SECRET, { expiresIn: env_1.env.JWT_REFRESH_EXPIRY });
    }
    formatUser(user) {
        const { password, refreshToken, ...userWithoutSecrets } = user;
        return userWithoutSecrets;
    }
    async register(data) {
        const existingUser = await this.userRepository.findByEmail(data.email);
        if (existingUser) {
            throw new errors_1.BadRequestError('Email is already registered');
        }
        const salt = await bcrypt_1.default.genSalt(10);
        const hashedPassword = await bcrypt_1.default.hash(data.password, salt);
        const newUser = await this.userRepository.create({
            email: data.email,
            password: hashedPassword,
            name: data.name,
            role: data.role || client_1.Role.USER,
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
    async login(data) {
        const user = await this.userRepository.findByEmail(data.email);
        if (!user) {
            throw new errors_1.UnauthorizedError('Invalid email or password');
        }
        const isPasswordValid = await bcrypt_1.default.compare(data.password, user.password);
        if (!isPasswordValid) {
            throw new errors_1.UnauthorizedError('Invalid email or password');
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
    async logout(userId) {
        await this.userRepository.updateRefreshToken(userId, null);
        return { success: true };
    }
    async refresh(token) {
        try {
            const decoded = jsonwebtoken_1.default.verify(token, env_1.env.JWT_REFRESH_SECRET);
            const user = await this.userRepository.findById(decoded.id);
            if (!user || user.refreshToken !== token) {
                throw new errors_1.UnauthorizedError('Session expired. Please log in again.');
            }
            const accessToken = this.generateAccessToken(user);
            const newRefreshToken = this.generateRefreshToken(user);
            await this.userRepository.updateRefreshToken(user.id, newRefreshToken);
            return {
                accessToken,
                refreshToken: newRefreshToken,
                user: this.formatUser(user),
            };
        }
        catch (error) {
            throw new errors_1.UnauthorizedError('Session expired. Please log in again.');
        }
    }
    async getProfile(userId) {
        const user = await this.userRepository.findById(userId);
        if (!user) {
            throw new errors_1.UnauthorizedError('User profile not found');
        }
        return this.formatUser(user);
    }
}
exports.AuthService = AuthService;
exports.authService = AuthService;
