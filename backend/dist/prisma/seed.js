"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const bcrypt = __importStar(require("bcrypt"));
const adapter_mariadb_1 = require("@prisma/adapter-mariadb");
const client_1 = require("@prisma/client");
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
    throw new Error('DATABASE_URL is required to run Prisma seed.');
}
const prisma = new client_1.PrismaClient({
    adapter: new adapter_mariadb_1.PrismaMariaDb(databaseUrl),
});
const permissions = [
    { code: 'products:manage', name: 'Manage products' },
    { code: 'orders:manage', name: 'Manage orders' },
    { code: 'staff:manage', name: 'Manage staff' },
    { code: 'customers:manage', name: 'Manage customers' },
    { code: 'revenue:view', name: 'View revenue reports' },
    { code: 'delivery-zones:manage', name: 'Manage delivery zones' },
    { code: 'promotions:manage', name: 'Manage promotions' },
    { code: 'pos:use', name: 'Use staff POS' },
];
const categories = [
    { name: 'Milk Tea', slug: 'milk-tea', description: 'Popular milk tea drinks.' },
    { name: 'Coffee', slug: 'coffee', description: 'Coffee and espresso drinks.' },
    { name: 'Snacks', slug: 'snacks', description: 'Small dishes and desserts.' },
    { name: 'Combo', slug: 'combo', description: 'Value meal combinations.' },
];
const deliveryZones = [
    {
        name: 'Central District',
        description: 'Fast delivery area in the city center.',
        deliveryFee: '15000',
    },
    {
        name: 'Near Store',
        description: 'Nearby store delivery area.',
        deliveryFee: '10000',
    },
    {
        name: 'Extended Area',
        description: 'Extended delivery area.',
        deliveryFee: '25000',
    },
];
const defaultSettings = {
    storeName: 'SmartOrder',
    storePhone: '',
    storeEmail: '',
    storeAddress: '',
    storeDescription: '',
    onlineOrderingEnabled: true,
    minimumOrderValue: 0,
    defaultPreparationMinutes: 20,
    customerCancelPendingEnabled: true,
    deliveryEnabled: true,
    defaultDeliveryFee: 0,
    freeDeliveryThreshold: 0,
    deliveryNote: '',
    cashPaymentEnabled: true,
    qrPaymentEnabled: true,
    payosPaymentEnabled: false,
    defaultTransferContent: 'SMARTORDER {orderCode}',
    systemDisplayName: 'SmartOrder',
    primaryAccentColor: '#F97316',
    showStoreStatusBadge: true,
    storeStatus: 'OPEN',
    customerAnnouncement: '',
    aiRecommendationEnabled: true,
};
const products = [
    {
        name: 'Classic Milk Tea',
        slug: 'classic-milk-tea',
        description: 'Classic milk tea with balanced sweetness.',
        price: '35000',
        stock: 100,
        categorySlug: 'milk-tea',
        isFeatured: true,
    },
    {
        name: 'Less Sugar Milk Tea',
        slug: 'less-sugar-milk-tea',
        description: 'A lighter milk tea option.',
        price: '38000',
        stock: 80,
        categorySlug: 'milk-tea',
        isFeatured: true,
    },
    {
        name: 'Iced Milk Coffee',
        slug: 'iced-milk-coffee',
        description: 'Vietnamese-style iced milk coffee.',
        price: '30000',
        stock: 120,
        categorySlug: 'coffee',
        isFeatured: true,
    },
    {
        name: 'Caramel Flan',
        slug: 'caramel-flan',
        description: 'Soft caramel flan dessert.',
        price: '18000',
        stock: 60,
        categorySlug: 'snacks',
        isFeatured: false,
    },
    {
        name: 'Milk Tea and Flan Combo',
        slug: 'milk-tea-flan-combo',
        description: 'A value combo with milk tea and flan.',
        price: '49000',
        stock: 50,
        categorySlug: 'combo',
        isFeatured: true,
    },
];
async function seedUsers(passwordHash) {
    await prisma.user.upsert({
        where: { email: 'admin@example.com' },
        update: {
            name: 'System Admin',
            role: client_1.UserRole.ADMIN,
            status: client_1.UserStatus.ACTIVE,
            passwordHash,
        },
        create: {
            name: 'System Admin',
            email: 'admin@example.com',
            passwordHash,
            role: client_1.UserRole.ADMIN,
            status: client_1.UserStatus.ACTIVE,
        },
    });
    await prisma.user.upsert({
        where: { email: 'staff@example.com' },
        update: {
            name: 'Store Staff',
            role: client_1.UserRole.STAFF,
            status: client_1.UserStatus.ACTIVE,
            passwordHash,
        },
        create: {
            name: 'Store Staff',
            email: 'staff@example.com',
            passwordHash,
            role: client_1.UserRole.STAFF,
            status: client_1.UserStatus.ACTIVE,
        },
    });
    await prisma.user.upsert({
        where: { email: 'customer@example.com' },
        update: {
            name: 'Sample Customer',
            role: client_1.UserRole.CUSTOMER,
            status: client_1.UserStatus.ACTIVE,
            passwordHash,
        },
        create: {
            name: 'Sample Customer',
            email: 'customer@example.com',
            passwordHash,
            role: client_1.UserRole.CUSTOMER,
            status: client_1.UserStatus.ACTIVE,
        },
    });
}
async function seedPermissions() {
    for (const permission of permissions) {
        const savedPermission = await prisma.permission.upsert({
            where: { code: permission.code },
            update: { name: permission.name },
            create: permission,
        });
        await prisma.rolePermission.upsert({
            where: {
                role_permissionId: {
                    role: client_1.UserRole.ADMIN,
                    permissionId: savedPermission.id,
                },
            },
            update: {},
            create: {
                role: client_1.UserRole.ADMIN,
                permissionId: savedPermission.id,
            },
        });
    }
    const staffPermissions = await prisma.permission.findMany({
        where: { code: { in: ['orders:manage', 'pos:use'] } },
    });
    for (const permission of staffPermissions) {
        await prisma.rolePermission.upsert({
            where: {
                role_permissionId: {
                    role: client_1.UserRole.STAFF,
                    permissionId: permission.id,
                },
            },
            update: {},
            create: {
                role: client_1.UserRole.STAFF,
                permissionId: permission.id,
            },
        });
    }
}
async function seedCatalog() {
    for (const category of categories) {
        await prisma.category.upsert({
            where: { slug: category.slug },
            update: {
                name: category.name,
                description: category.description,
                isActive: true,
            },
            create: category,
        });
    }
    for (const product of products) {
        const category = await prisma.category.findUniqueOrThrow({
            where: { slug: product.categorySlug },
        });
        await prisma.product.upsert({
            where: { slug: product.slug },
            update: {
                name: product.name,
                description: product.description,
                price: product.price,
                stock: product.stock,
                isFeatured: product.isFeatured,
                status: client_1.ProductStatus.ACTIVE,
                categoryId: category.id,
            },
            create: {
                name: product.name,
                slug: product.slug,
                description: product.description,
                price: product.price,
                stock: product.stock,
                isFeatured: product.isFeatured,
                status: client_1.ProductStatus.ACTIVE,
                categoryId: category.id,
            },
        });
    }
}
async function seedDeliveryZones() {
    for (const zone of deliveryZones) {
        const existing = await prisma.deliveryZone.findFirst({
            where: { name: zone.name },
        });
        if (existing) {
            await prisma.deliveryZone.update({
                where: { id: existing.id },
                data: {
                    description: zone.description,
                    deliveryFee: zone.deliveryFee,
                    isActive: true,
                },
            });
        }
        else {
            await prisma.deliveryZone.create({ data: zone });
        }
    }
}
async function seedPromotions() {
    await prisma.promotion.upsert({
        where: { code: 'WELCOME10' },
        update: {
            name: 'Welcome 10%',
            discountType: client_1.DiscountType.PERCENT,
            discountValue: '10',
            minOrderValue: '50000',
            usageLimit: 100,
            isActive: true,
            vipOnly: false,
            startDate: new Date('2026-01-01T00:00:00.000Z'),
            endDate: new Date('2026-12-31T23:59:59.999Z'),
        },
        create: {
            code: 'WELCOME10',
            name: 'Welcome 10%',
            description: '10 percent off eligible orders.',
            discountType: client_1.DiscountType.PERCENT,
            discountValue: '10',
            minOrderValue: '50000',
            usageLimit: 100,
            isActive: true,
            vipOnly: false,
            startDate: new Date('2026-01-01T00:00:00.000Z'),
            endDate: new Date('2026-12-31T23:59:59.999Z'),
        },
    });
}
async function seedSettings() {
    for (const [key, value] of Object.entries(defaultSettings)) {
        await prisma.setting.upsert({
            where: { key },
            update: {},
            create: { key, value },
        });
    }
}
async function main() {
    const passwordHash = await bcrypt.hash('123456', 10);
    await seedUsers(passwordHash);
    await seedPermissions();
    await seedDeliveryZones();
    await seedCatalog();
    await seedPromotions();
    await seedSettings();
}
main()
    .then(async () => {
    await prisma.$disconnect();
})
    .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
});
//# sourceMappingURL=seed.js.map