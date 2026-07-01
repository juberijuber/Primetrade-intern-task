"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorize = void 0;
const errors_1 = require("../utils/errors");
const authorize = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            throw new errors_1.UnauthorizedError('User authentication required');
        }
        if (!allowedRoles.includes(req.user.role)) {
            throw new errors_1.ForbiddenError('You do not have permission to perform this action');
        }
        next();
    };
};
exports.authorize = authorize;
