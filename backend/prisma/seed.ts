import 'dotenv/config';
import * as bcrypt from 'bcrypt';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import {
  DiscountType,
  PrismaClient,
  ProductStatus,
  UserRole,
  UserStatus,
} from '@prisma/client';

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('DATABASE_URL is required to run Prisma seed.');
}

const prisma = new PrismaClient({
  adapter: new PrismaMariaDb(databaseUrl),
});

const permissions = [
  { code: 'products:manage', name: 'Manage products' },
  { code: 'orders:manage', name: 'Manage orders' },
  { code: 'staff:manage', name: 'Manage staff' },
  { code: 'customers:manage', name: 'Manage customers' },
  { code: 'dashboard:view', name: 'View dashboard overview' },
  { code: 'revenue:view', name: 'View revenue reports' },
  { code: 'delivery-zones:manage', name: 'Manage delivery zones' },
  { code: 'promotions:manage', name: 'Manage promotions' },
  { code: 'banners:manage', name: 'Manage banners' },
  { code: 'notifications:manage', name: 'Manage notifications' },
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
  manualQrBankCode: '',
  manualQrAccountNumber: '',
  manualQrAccountName: '',
  manualQrTemplate: 'compact2',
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

async function seedUsers(passwordHash: string) {
  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {
      name: 'System Admin',
      role: UserRole.ADMIN,
      status: UserStatus.ACTIVE,
      passwordHash,
    },
    create: {
      name: 'System Admin',
      email: 'admin@example.com',
      passwordHash,
      role: UserRole.ADMIN,
      status: UserStatus.ACTIVE,
    },
  });

  await prisma.user.upsert({
    where: { email: 'staff@example.com' },
    update: {
      name: 'Store Staff',
      role: UserRole.STAFF,
      status: UserStatus.ACTIVE,
      passwordHash,
    },
    create: {
      name: 'Store Staff',
      email: 'staff@example.com',
      passwordHash,
      role: UserRole.STAFF,
      status: UserStatus.ACTIVE,
    },
  });

  await prisma.user.upsert({
    where: { email: 'customer@example.com' },
    update: {
      name: 'Sample Customer',
      role: UserRole.CUSTOMER,
      status: UserStatus.ACTIVE,
      passwordHash,
    },
    create: {
      name: 'Sample Customer',
      email: 'customer@example.com',
      passwordHash,
      role: UserRole.CUSTOMER,
      status: UserStatus.ACTIVE,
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
          role: UserRole.ADMIN,
          permissionId: savedPermission.id,
        },
      },
      update: {},
      create: {
        role: UserRole.ADMIN,
        permissionId: savedPermission.id,
      },
    });
  }

  await prisma.rolePermission.deleteMany({ where: { role: UserRole.STAFF } });
}

async function seedStaffDemoPermissions() {
  const [staff, posPermission] = await Promise.all([
    prisma.user.findUnique({ where: { email: 'staff@example.com' } }),
    prisma.permission.findUnique({ where: { code: 'pos:use' } }),
  ]);

  if (!staff || !posPermission) return;

  await prisma.userPermission.upsert({
    where: {
      userId_permissionId: {
        userId: staff.id,
        permissionId: posPermission.id,
      },
    },
    update: {},
    create: {
      userId: staff.id,
      permissionId: posPermission.id,
    },
  });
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
        status: ProductStatus.ACTIVE,
        categoryId: category.id,
      },
      create: {
        name: product.name,
        slug: product.slug,
        description: product.description,
        price: product.price,
        stock: product.stock,
        isFeatured: product.isFeatured,
        status: ProductStatus.ACTIVE,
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
    } else {
      await prisma.deliveryZone.create({ data: zone });
    }
  }
}

async function seedPromotions() {
  await prisma.promotion.upsert({
    where: { code: 'WELCOME10' },
    update: {
      name: 'Welcome 10%',
      discountType: DiscountType.PERCENT,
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
      discountType: DiscountType.PERCENT,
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
  await seedStaffDemoPermissions();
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
