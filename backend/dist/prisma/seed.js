"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt_1 = __importDefault(require("bcrypt"));
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Starting database seeding...');
    // 1. Clean existing database records
    await prisma.product.deleteMany({});
    await prisma.user.deleteMany({});
    console.log('🧹 Cleaned existing database tables.');
    // 2. Generate passwords
    const salt = await bcrypt_1.default.genSalt(10);
    const adminPassword = await bcrypt_1.default.hash('Admin@123', salt);
    const userPassword = await bcrypt_1.default.hash('User@123', salt);
    // 3. Create Admin User
    const admin = await prisma.user.create({
        data: {
            email: 'admin@example.com',
            password: adminPassword,
            name: 'System Admin',
            role: client_1.Role.ADMIN,
        },
    });
    console.log(`👤 Created Admin: ${admin.email} (Role: ${admin.role})`);
    // 4. Create Normal User
    const user = await prisma.user.create({
        data: {
            email: 'user@example.com',
            password: userPassword,
            name: 'Standard User',
            role: client_1.Role.USER,
        },
    });
    console.log(`👤 Created User: ${user.email} (Role: ${user.role})`);
    // 5. Create default Products
    const products = [
        {
            name: 'Quantum Laptop X1',
            description: 'Ultra-thin, 16-inch laptop with next-gen quantum processor, 32GB RAM, and 1TB SSD. Built for future-proof calculations and high-intensity coding workloads.',
            price: 1899.99,
            quantity: 15,
        },
        {
            name: 'ErgoWave Keyboard',
            description: 'Split ergonomic keyboard featuring mechanical hot-swappable tactile switches, dynamic RGB backlighting, and padded memory foam wrist support.',
            price: 159.50,
            quantity: 50,
        },
        {
            name: 'OmniView 34" Curved Monitor',
            description: 'Ultrawide 1440p QD-OLED display with 175Hz refresh rate, 1800R curvature, and built-in KVM switch. Perfect for immersive multitasking and media editing.',
            price: 849.99,
            quantity: 8,
        },
        {
            name: 'CyberTrack Precision Mouse',
            description: 'Wireless gaming and developer mouse with 26,000 DPI optical sensor, custom programmable macros, and hyper-scroll metallic wheel.',
            price: 89.90,
            quantity: 120,
        },
        {
            name: 'AeroShield Desk Mat',
            description: 'Waterproof felt desk pad with anti-slip rubberized backing, premium stitched borders, and noise-damping material.',
            price: 29.99,
            quantity: 200,
        },
    ];
    for (const item of products) {
        const prod = await prisma.product.create({
            data: item,
        });
        console.log(`📦 Created Product: ${prod.name} (Price: $${prod.price})`);
    }
    console.log('✅ Seeding completed successfully!');
}
main()
    .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
