"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
const prisma_service_1 = require("../prisma/prisma.service");
const slug_1 = require("../common/utils/slug");
let ProductsService = class ProductsService {
    prisma;
    auditLogs;
    constructor(prisma, auditLogs) {
        this.prisma = prisma;
        this.auditLogs = auditLogs;
    }
    async findAll(query) {
        const page = Number(query.page ?? 1);
        const limit = Number(query.limit ?? 10);
        const skip = (page - 1) * limit;
        const where = {
            deletedAt: null,
            status: query.status ?? { not: client_1.ProductStatus.DELETED },
            categoryId: query.categoryId || undefined,
            OR: query.search
                ? [
                    { name: { contains: query.search } },
                    { slug: { contains: query.search } },
                    { description: { contains: query.search } },
                ]
                : undefined,
        };
        const [items, total] = await this.prisma.$transaction([
            this.prisma.product.findMany({
                where,
                include: { category: true, images: true },
                orderBy: { [query.sortBy ?? 'createdAt']: query.sortOrder ?? 'desc' },
                skip,
                take: limit,
            }),
            this.prisma.product.count({ where }),
        ]);
        return {
            items,
            meta: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        };
    }
    async findOne(id) {
        const product = await this.prisma.product.findFirst({
            where: { id, deletedAt: null },
            include: { category: true, images: true },
        });
        if (!product) {
            throw new common_1.NotFoundException('Product not found.');
        }
        return product;
    }
    async create(dto, actorId) {
        await this.ensureCategoryExists(dto.categoryId);
        const slug = dto.slug?.trim() || (0, slug_1.createSlug)(dto.name);
        await this.ensureSlugAvailable(slug);
        const product = await this.prisma.product.create({
            data: {
                name: dto.name,
                slug,
                description: dto.description,
                price: dto.price,
                stock: dto.stock,
                categoryId: dto.categoryId,
                status: dto.status ?? client_1.ProductStatus.ACTIVE,
                isFeatured: dto.isFeatured ?? false,
                images: dto.imageUrl
                    ? { create: { imageUrl: dto.imageUrl, sortOrder: 0 } }
                    : undefined,
            },
            include: { category: true, images: true },
        });
        await this.auditLogs.record({
            actorId,
            action: 'PRODUCT_CREATED',
            entity: 'Product',
            entityId: product.id,
            newValue: this.snapshot(product),
        });
        return product;
    }
    async update(id, dto, actorId) {
        const before = await this.findOne(id);
        if (dto.categoryId) {
            await this.ensureCategoryExists(dto.categoryId);
        }
        const slug = dto.slug?.trim() || (dto.name ? (0, slug_1.createSlug)(dto.name) : undefined);
        if (slug) {
            await this.ensureSlugAvailable(slug, id);
        }
        const product = await this.prisma.product.update({
            where: { id },
            data: {
                name: dto.name,
                slug,
                description: dto.description,
                price: dto.price,
                stock: dto.stock,
                categoryId: dto.categoryId,
                status: dto.status,
                isFeatured: dto.isFeatured,
            },
            include: { category: true, images: true },
        });
        if (dto.imageUrl !== undefined) {
            await this.prisma.productImage.deleteMany({ where: { productId: id } });
            if (dto.imageUrl) {
                await this.prisma.productImage.create({
                    data: { productId: id, imageUrl: dto.imageUrl, sortOrder: 0 },
                });
            }
        }
        const after = await this.findOne(product.id);
        await this.auditLogs.record({
            actorId,
            action: 'PRODUCT_UPDATED',
            entity: 'Product',
            entityId: id,
            oldValue: this.snapshot(before),
            newValue: this.snapshot(after),
        });
        return after;
    }
    async updateStatus(id, dto, actorId) {
        const before = await this.findOne(id);
        const product = await this.prisma.product.update({
            where: { id },
            data: {
                status: dto.status,
                deletedAt: dto.status === client_1.ProductStatus.DELETED ? new Date() : null,
            },
        });
        await this.auditLogs.record({
            actorId,
            action: 'PRODUCT_STATUS_UPDATED',
            entity: 'Product',
            entityId: id,
            oldValue: this.snapshot(before),
            newValue: this.snapshot(product),
        });
        return product;
    }
    async remove(id, actorId) {
        const before = await this.findOne(id);
        const product = await this.prisma.product.update({
            where: { id },
            data: { status: client_1.ProductStatus.DELETED, deletedAt: new Date() },
        });
        await this.auditLogs.record({
            actorId,
            action: 'PRODUCT_DELETED',
            entity: 'Product',
            entityId: id,
            oldValue: this.snapshot(before),
            newValue: this.snapshot(product),
        });
        return product;
    }
    snapshot(product) {
        return {
            id: product.id,
            name: product.name,
            slug: product.slug,
            price: Number(product.price),
            stock: product.stock,
            status: product.status,
            categoryId: product.categoryId,
            isFeatured: product.isFeatured,
            deletedAt: product.deletedAt?.toISOString() ?? null,
        };
    }
    async ensureCategoryExists(categoryId) {
        const category = await this.prisma.category.findFirst({
            where: { id: categoryId, deletedAt: null, isActive: true },
        });
        if (!category) {
            throw new common_1.NotFoundException('Category not found.');
        }
    }
    async ensureSlugAvailable(slug, currentId) {
        const existing = await this.prisma.product.findUnique({ where: { slug } });
        if (existing && existing.id !== currentId) {
            throw new common_1.ConflictException('Product slug already exists.');
        }
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        audit_logs_service_1.AuditLogsService])
], ProductsService);
//# sourceMappingURL=products.service.js.map