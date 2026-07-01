"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const productController_1 = require("../controllers/productController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const roleMiddleware_1 = require("../middleware/roleMiddleware");
const productValidator_1 = require("../validators/productValidator");
const validationMiddleware_1 = require("../middleware/validationMiddleware");
const client_1 = require("@prisma/client");
const router = (0, express_1.Router)();
/**
 * @openapi
 * /products:
 *   get:
 *     summary: Retrieve list of products
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search query for product name or description
 *     responses:
 *       200:
 *         description: List of products retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/StandardResponse'
 *       401:
 *         description: Unauthorized
 */
router.get('/', authMiddleware_1.authenticate, productController_1.getAllProducts);
/**
 * @openapi
 * /products/{id}:
 *   get:
 *     summary: Retrieve product by ID
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Product retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Product not found
 */
router.get('/:id', authMiddleware_1.authenticate, productValidator_1.productIdValidator, validationMiddleware_1.validateRequest, productController_1.getProductById);
/**
 * @openapi
 * /products:
 *   post:
 *     summary: Create a new product (ADMIN only)
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, description, price, quantity]
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *                 format: float
 *               quantity:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Product created successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden (ADMIN required)
 */
router.post('/', authMiddleware_1.authenticate, (0, roleMiddleware_1.authorize)(client_1.Role.ADMIN), productValidator_1.productCreateValidator, validationMiddleware_1.validateRequest, productController_1.createProduct);
/**
 * @openapi
 * /products/{id}:
 *   put:
 *     summary: Update an existing product (ADMIN only)
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *                 format: float
 *               quantity:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Product updated successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Product not found
 */
router.put('/:id', authMiddleware_1.authenticate, (0, roleMiddleware_1.authorize)(client_1.Role.ADMIN), productValidator_1.productUpdateValidator, validationMiddleware_1.validateRequest, productController_1.updateProduct);
/**
 * @openapi
 * /products/{id}:
 *   delete:
 *     summary: Delete a product (ADMIN only)
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Product deleted successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Product not found
 */
router.delete('/:id', authMiddleware_1.authenticate, (0, roleMiddleware_1.authorize)(client_1.Role.ADMIN), productValidator_1.productIdValidator, validationMiddleware_1.validateRequest, productController_1.deleteProduct);
exports.default = router;
