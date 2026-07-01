"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRequest = void 0;
const express_validator_1 = require("express-validator");
const errors_1 = require("../utils/errors");
const validateRequest = (req, res, next) => {
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        const messages = errors
            .array()
            .map((err) => `${err.type === 'field' ? err.path : 'param'}: ${err.msg}`)
            .join('; ');
        throw new errors_1.BadRequestError(`Validation failed: ${messages}`);
    }
    next();
};
exports.validateRequest = validateRequest;
