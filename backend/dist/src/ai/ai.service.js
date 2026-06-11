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
exports.AiService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const settings_service_1 = require("../settings/settings.service");
const stopWords = new Set([
    'toi',
    'muon',
    'mon',
    'gia',
    'duoi',
    'tren',
    'cho',
    'can',
    'an',
    'uong',
    'va',
    'hoac',
    'mot',
    'cac',
    'the',
]);
let AiService = class AiService {
    prisma;
    settingsService;
    constructor(prisma, settingsService) {
        this.prisma = prisma;
        this.settingsService = settingsService;
    }
    async recommendProducts(dto, user) {
        const settings = await this.settingsService.findAll();
        if (!settings.aiRecommendationEnabled) {
            throw new common_1.BadRequestException('Tính năng AI tư vấn hiện đang tạm tắt.');
        }
        const products = await this.prisma.product.findMany({
            where: {
                deletedAt: null,
                status: client_1.ProductStatus.ACTIVE,
                stock: { gt: 0 },
                category: { isActive: true, deletedAt: null },
            },
            include: {
                category: true,
                images: { orderBy: { sortOrder: 'asc' }, take: 1 },
            },
            orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
            take: 80,
        });
        const message = this.normalize(dto.message);
        const requestedMaxPrice = this.extractMaxPrice(message);
        const keywords = this.extractKeywords(message);
        const ranked = products
            .map((product) => {
            const searchable = this.normalize(`${product.name} ${product.slug} ${product.description ?? ''} ${product.category.name}`);
            const price = Number(product.price);
            const keywordHits = keywords.filter((keyword) => searchable.includes(keyword)).length;
            let score = keywordHits * 8;
            if (requestedMaxPrice && price <= requestedMaxPrice)
                score += 10;
            if (requestedMaxPrice && price > requestedMaxPrice)
                score -= 12;
            if (product.isFeatured)
                score += 2;
            if (message.includes('nhe') &&
                this.containsAny(searchable, ['salad', 'snack', 'tra', 'juice']))
                score += 4;
            if (message.includes('it ngot') &&
                this.containsAny(searchable, [
                    'it duong',
                    'khong duong',
                    'tra',
                    'coffee',
                ]))
                score += 4;
            if (message.includes('cay') &&
                this.containsAny(searchable, ['cay', 'spicy']))
                score += 4;
            return { product, score };
        })
            .filter((item) => item.score > -10)
            .sort((a, b) => b.score - a.score ||
            Number(a.product.price) - Number(b.product.price))
            .slice(0, 5);
        const selected = (ranked.length
            ? ranked
            : products.slice(0, 5).map((product) => ({ product, score: 0 }))).map(({ product, score }) => ({
            id: product.id,
            name: product.name,
            slug: product.slug,
            description: product.description,
            price: Number(product.price),
            stock: product.stock,
            categoryName: product.category.name,
            imageUrl: product.images[0]?.imageUrl ?? null,
            reason: this.buildReason(score, requestedMaxPrice, Number(product.price)),
        }));
        const response = {
            reply: this.buildReply(selected.length, requestedMaxPrice),
            products: selected,
        };
        await this.prisma.aiRecommendationLog.create({
            data: {
                customerId: user?.id,
                prompt: dto.message,
                response: response,
            },
        });
        return response;
    }
    normalize(value) {
        return value
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9\s]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }
    extractKeywords(message) {
        return message
            .split(' ')
            .map((word) => word.trim())
            .filter((word) => word.length >= 3 && !stopWords.has(word));
    }
    extractMaxPrice(message) {
        const match = message.match(/(?:duoi|toi da|<=|<)\s*(\d{4,9})/);
        if (!match)
            return null;
        const value = Number(match[1]);
        return Number.isFinite(value) ? value : null;
    }
    containsAny(value, keywords) {
        return keywords.some((keyword) => value.includes(keyword));
    }
    buildReason(score, maxPrice, price) {
        if (maxPrice && price <= maxPrice)
            return 'Matches your budget and request.';
        if (score > 0)
            return 'Matches keywords from your request.';
        return 'Popular available item from the menu.';
    }
    buildReply(count, maxPrice) {
        if (!count)
            return 'No available products match this request right now.';
        if (maxPrice) {
            return `I found ${count} available option(s), prioritizing items within your budget.`;
        }
        return `I found ${count} available option(s) that best match your request.`;
    }
};
exports.AiService = AiService;
exports.AiService = AiService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        settings_service_1.SettingsService])
], AiService);
//# sourceMappingURL=ai.service.js.map