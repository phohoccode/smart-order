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
exports.PromotionsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
const prisma_service_1 = require("../prisma/prisma.service");
let PromotionsService = class PromotionsService {
    prisma;
    auditLogs;
    constructor(prisma, auditLogs) {
        this.prisma = prisma;
        this.auditLogs = auditLogs;
    }
    findAll(active) {
        const isActive = active === undefined || active === '' ? undefined : active === 'true';
        return this.prisma.promotion.findMany({
            where: { deletedAt: null, isActive },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOne(id) {
        const promotion = await this.prisma.promotion.findFirst({
            where: { id, deletedAt: null },
        });
        if (!promotion)
            throw new common_1.NotFoundException('Promotion not found.');
        return promotion;
    }
    async create(dto, actorId) {
        await this.ensureCodeAvailable(dto.code);
        this.ensureDateRange(dto.startDate, dto.endDate);
        const promotion = await this.prisma.promotion.create({
            data: {
                code: dto.code.trim().toUpperCase(),
                name: dto.name,
                description: dto.description,
                discountType: dto.discountType,
                discountValue: dto.discountValue,
                minOrderValue: dto.minOrderValue,
                usageLimit: dto.usageLimit,
                startDate: new Date(dto.startDate),
                endDate: new Date(dto.endDate),
                isActive: dto.isActive ?? true,
                vipOnly: dto.vipOnly ?? false,
            },
        });
        await this.auditLogs.record({
            actorId,
            action: 'PROMOTION_CREATED',
            entity: 'Promotion',
            entityId: promotion.id,
            newValue: this.snapshot(promotion),
        });
        return promotion;
    }
    async update(id, dto, actorId) {
        const before = await this.findOne(id);
        if (dto.code)
            await this.ensureCodeAvailable(dto.code, id);
        if (dto.startDate && dto.endDate)
            this.ensureDateRange(dto.startDate, dto.endDate);
        const promotion = await this.prisma.promotion.update({
            where: { id },
            data: {
                code: dto.code?.trim().toUpperCase(),
                name: dto.name,
                description: dto.description,
                discountType: dto.discountType,
                discountValue: dto.discountValue,
                minOrderValue: dto.minOrderValue,
                usageLimit: dto.usageLimit,
                startDate: dto.startDate ? new Date(dto.startDate) : undefined,
                endDate: dto.endDate ? new Date(dto.endDate) : undefined,
                isActive: dto.isActive,
                vipOnly: dto.vipOnly,
            },
        });
        await this.auditLogs.record({
            actorId,
            action: 'PROMOTION_UPDATED',
            entity: 'Promotion',
            entityId: id,
            oldValue: this.snapshot(before),
            newValue: this.snapshot(promotion),
        });
        return promotion;
    }
    async remove(id, actorId) {
        const before = await this.findOne(id);
        const promotion = await this.prisma.promotion.update({
            where: { id },
            data: { isActive: false, deletedAt: new Date() },
        });
        await this.auditLogs.record({
            actorId,
            action: 'PROMOTION_DELETED',
            entity: 'Promotion',
            entityId: id,
            oldValue: this.snapshot(before),
            newValue: this.snapshot(promotion),
        });
        return promotion;
    }
    async apply(customerId, dto) {
        const customer = await this.prisma.user.findUnique({
            where: { id: customerId },
        });
        if (!customer)
            throw new common_1.NotFoundException('Customer not found.');
        const result = await this.validatePromotion(dto.code, dto.orderAmount, customer.isVip);
        return {
            promotion: result.promotion,
            discountAmount: result.discountAmount,
            finalAmount: Math.max(0, dto.orderAmount - result.discountAmount),
        };
    }
    async validatePromotion(code, orderAmount, isVip) {
        const promotion = await this.prisma.promotion.findFirst({
            where: { code: code.trim().toUpperCase(), deletedAt: null },
        });
        if (!promotion)
            throw new common_1.NotFoundException('Promotion not found.');
        const now = new Date();
        if (!promotion.isActive)
            throw new common_1.BadRequestException('Promotion is not active.');
        if (promotion.startDate > now || promotion.endDate < now)
            throw new common_1.BadRequestException('Promotion is not in valid date range.');
        if (promotion.usageLimit !== null &&
            promotion.usedCount >= promotion.usageLimit)
            throw new common_1.BadRequestException('Promotion usage limit reached.');
        if (promotion.vipOnly && !isVip)
            throw new common_1.BadRequestException('Promotion is only available for VIP customers.');
        if (promotion.minOrderValue !== null &&
            orderAmount < Number(promotion.minOrderValue))
            throw new common_1.BadRequestException('Order does not meet minimum value.');
        const discountAmount = promotion.discountType === client_1.DiscountType.PERCENT
            ? Math.min(orderAmount, Math.round((orderAmount * Number(promotion.discountValue)) / 100))
            : Math.min(orderAmount, Number(promotion.discountValue));
        return { promotion, discountAmount };
    }
    snapshot(promotion) {
        return {
            id: promotion.id,
            code: promotion.code,
            name: promotion.name,
            discountType: promotion.discountType,
            discountValue: Number(promotion.discountValue),
            minOrderValue: promotion.minOrderValue === null
                ? null
                : Number(promotion.minOrderValue),
            usageLimit: promotion.usageLimit,
            usedCount: promotion.usedCount,
            startDate: promotion.startDate.toISOString(),
            endDate: promotion.endDate.toISOString(),
            isActive: promotion.isActive,
            vipOnly: promotion.vipOnly,
            deletedAt: promotion.deletedAt?.toISOString() ?? null,
        };
    }
    async ensureCodeAvailable(code, currentId) {
        const existing = await this.prisma.promotion.findUnique({
            where: { code: code.trim().toUpperCase() },
        });
        if (existing && existing.id !== currentId)
            throw new common_1.ConflictException('Promotion code already exists.');
    }
    ensureDateRange(startDate, endDate) {
        if (new Date(startDate) > new Date(endDate))
            throw new common_1.BadRequestException('Start date must be before end date.');
    }
};
exports.PromotionsService = PromotionsService;
exports.PromotionsService = PromotionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        audit_logs_service_1.AuditLogsService])
], PromotionsService);
//# sourceMappingURL=promotions.service.js.map