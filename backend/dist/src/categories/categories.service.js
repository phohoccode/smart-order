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
exports.CategoriesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const slug_1 = require("../common/utils/slug");
let CategoriesService = class CategoriesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    findAll() {
        return this.prisma.category.findMany({
            where: { deletedAt: null },
            orderBy: { createdAt: 'desc' },
            include: { _count: { select: { products: true } } },
        });
    }
    async findOne(id) {
        const category = await this.prisma.category.findFirst({
            where: { id, deletedAt: null },
        });
        if (!category) {
            throw new common_1.NotFoundException('Category not found.');
        }
        return category;
    }
    async create(dto) {
        const slug = dto.slug?.trim() || (0, slug_1.createSlug)(dto.name);
        await this.ensureSlugAvailable(slug);
        return this.prisma.category.create({
            data: {
                name: dto.name,
                slug,
                description: dto.description,
                isActive: dto.isActive ?? true,
            },
        });
    }
    async update(id, dto) {
        await this.findOne(id);
        const slug = dto.slug?.trim() || (dto.name ? (0, slug_1.createSlug)(dto.name) : undefined);
        if (slug) {
            await this.ensureSlugAvailable(slug, id);
        }
        return this.prisma.category.update({
            where: { id },
            data: {
                name: dto.name,
                slug,
                description: dto.description,
                isActive: dto.isActive,
            },
        });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.category.update({
            where: { id },
            data: { deletedAt: new Date(), isActive: false },
        });
    }
    async ensureSlugAvailable(slug, currentId) {
        const existing = await this.prisma.category.findUnique({ where: { slug } });
        if (existing && existing.id !== currentId) {
            throw new common_1.ConflictException('Category slug already exists.');
        }
    }
};
exports.CategoriesService = CategoriesService;
exports.CategoriesService = CategoriesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CategoriesService);
//# sourceMappingURL=categories.service.js.map