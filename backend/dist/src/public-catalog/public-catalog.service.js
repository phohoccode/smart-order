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
exports.PublicCatalogService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
let PublicCatalogService = class PublicCatalogService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findProducts(query) {
        const page = Number(query.page ?? 1);
        const limit = Number(query.limit ?? 12);
        const skip = (page - 1) * limit;
        const orderBy = this.buildProductOrderBy(query.sort);
        const where = {
            deletedAt: null,
            status: client_1.ProductStatus.ACTIVE,
            category: { isActive: true, deletedAt: null },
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
                include: { category: true, images: { orderBy: { sortOrder: 'asc' } } },
                orderBy,
                skip,
                take: limit,
            }),
            this.prisma.product.count({ where }),
        ]);
        return {
            items,
            meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
        };
    }
    buildProductOrderBy(sort) {
        switch (sort) {
            case 'price_asc':
                return [{ price: 'asc' }, { createdAt: 'desc' }];
            case 'price_desc':
                return [{ price: 'desc' }, { createdAt: 'desc' }];
            case 'name_asc':
                return [{ name: 'asc' }, { createdAt: 'desc' }];
            case 'newest':
                return [{ createdAt: 'desc' }];
            case 'featured':
            default:
                return [{ isFeatured: 'desc' }, { createdAt: 'desc' }];
        }
    }
    async findProductBySlug(slug) {
        const product = await this.prisma.product.findFirst({
            where: {
                slug,
                deletedAt: null,
                status: client_1.ProductStatus.ACTIVE,
                category: { isActive: true, deletedAt: null },
            },
            include: { category: true, images: { orderBy: { sortOrder: 'asc' } } },
        });
        if (!product) {
            throw new common_1.NotFoundException('Product not found.');
        }
        return product;
    }
    findCategories() {
        return this.prisma.category.findMany({
            where: { isActive: true, deletedAt: null },
            orderBy: { name: 'asc' },
        });
    }
};
exports.PublicCatalogService = PublicCatalogService;
exports.PublicCatalogService = PublicCatalogService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PublicCatalogService);
//# sourceMappingURL=public-catalog.service.js.map