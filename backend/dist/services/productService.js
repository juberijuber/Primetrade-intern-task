"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productService = exports.ProductService = void 0;
const productRepository_1 = require("../repositories/productRepository");
const errors_1 = require("../utils/errors");
class ProductService {
    productRepository = new productRepository_1.ProductRepository();
    async getAllProducts(search) {
        return this.productRepository.findAll(search);
    }
    async getProductById(id) {
        const product = await this.productRepository.findById(id);
        if (!product) {
            throw new errors_1.NotFoundError(`Product with ID ${id} not found`);
        }
        return product;
    }
    async createProduct(data) {
        return this.productRepository.create({
            name: data.name,
            description: data.description,
            price: parseFloat(data.price),
            quantity: parseInt(data.quantity, 10),
        });
    }
    async updateProduct(id, data) {
        // Ensure product exists
        await this.getProductById(id);
        const updateData = {};
        if (data.name !== undefined)
            updateData.name = data.name;
        if (data.description !== undefined)
            updateData.description = data.description;
        if (data.price !== undefined)
            updateData.price = parseFloat(data.price);
        if (data.quantity !== undefined)
            updateData.quantity = parseInt(data.quantity, 10);
        return this.productRepository.update(id, updateData);
    }
    async deleteProduct(id) {
        // Ensure product exists
        await this.getProductById(id);
        return this.productRepository.delete(id);
    }
}
exports.ProductService = ProductService;
exports.productService = ProductService;
