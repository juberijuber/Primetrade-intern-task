"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProfile = exports.refresh = exports.logout = exports.login = exports.register = void 0;
const authService_1 = require("../services/authService");
const errors_1 = require("../utils/errors");
const env_1 = require("../config/env");
const authService = new authService_1.AuthService();
// Helper to set refresh token cookie
const setRefreshTokenCookie = (res, token) => {
    res.cookie('refreshToken', token, {
        httpOnly: true,
        secure: env_1.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days matching JWT expiry
    });
};
const register = async (req, res, next) => {
    try {
        const result = await authService.register(req.body);
        setRefreshTokenCookie(res, result.refreshToken);
        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            data: {
                user: result.user,
                accessToken: result.accessToken,
            },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.register = register;
const login = async (req, res, next) => {
    try {
        const result = await authService.login(req.body);
        setRefreshTokenCookie(res, result.refreshToken);
        res.status(200).json({
            success: true,
            message: 'Login successful',
            data: {
                user: result.user,
                accessToken: result.accessToken,
            },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.login = login;
const logout = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        if (userId) {
            await authService.logout(userId);
        }
        res.clearCookie('refreshToken', {
            httpOnly: true,
            secure: env_1.env.NODE_ENV === 'production',
            sameSite: 'strict',
        });
        res.status(200).json({
            success: true,
            message: 'Logged out successfully',
            data: null,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.logout = logout;
const refresh = async (req, res, next) => {
    try {
        // Read from cookie first, fall back to body
        const token = req.cookies?.refreshToken || req.body.refreshToken;
        if (!token) {
            throw new errors_1.UnauthorizedError('Refresh token is missing');
        }
        const result = await authService.refresh(token);
        setRefreshTokenCookie(res, result.refreshToken);
        res.status(200).json({
            success: true,
            message: 'Token refreshed successfully',
            data: {
                user: result.user,
                accessToken: result.accessToken,
            },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.refresh = refresh;
const getProfile = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new errors_1.UnauthorizedError('User not authenticated');
        }
        const user = await authService.getProfile(userId);
        res.status(200).json({
            success: true,
            message: 'Profile retrieved successfully',
            data: { user },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getProfile = getProfile;
