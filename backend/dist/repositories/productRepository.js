"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductRepository = void 0;
const db_1 = __importDefault(require("../config/db"));
class ProductRepository {
    async findAll(search) {
        if (search) {
            return db_1.default.product.findMany({
                where: {
                    OR: [
                        { name: { contains: search, mode: 'insensitive' } },
                        { description: { contains: search, mode: 'insensitive' } },
                    ],
                },
                orderBy: { createdAt: 'desc' },
            });
        }
        return db_1.default.product.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }
    async findById(id) {
        return db_1.default.product.findUnique({
            where: { id },
        });
    }
    async create(data) {
        return db_1.default.product.create({
            data,
        });
    }
    async update(id, data) {
        return db_1.default.product.update({
            where: { id },
            data,
        });
    }
    async delete(id) {
        return db_1.default.product.delete({
            where: { id },
        });
    }
}
exports.ProductRepository = ProductRepository;
