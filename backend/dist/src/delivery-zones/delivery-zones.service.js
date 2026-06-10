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
exports.DeliveryZonesService = void 0;
const common_1 = require("@nestjs/common");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
const prisma_service_1 = require("../prisma/prisma.service");
let DeliveryZonesService = class DeliveryZonesService {
    prisma;
    auditLogs;
    constructor(prisma, auditLogs) {
        this.prisma = prisma;
        this.auditLogs = auditLogs;
    }
    findAll(active) {
        const isActive = active === undefined || active === '' ? undefined : active === 'true';
        return this.prisma.deliveryZone.findMany({
            where: { deletedAt: null, isActive },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOne(id) {
        const zone = await this.prisma.deliveryZone.findFirst({
            where: { id, deletedAt: null },
        });
        if (!zone) {
            throw new common_1.NotFoundException('Delivery zone not found.');
        }
        return zone;
    }
    async create(dto, actorId) {
        const zone = await this.prisma.deliveryZone.create({
            data: {
                name: dto.name,
                description: dto.description,
                deliveryFee: dto.deliveryFee,
                isActive: dto.isActive ?? true,
            },
        });
        await this.auditLogs.record({
            actorId,
            action: 'DELIVERY_ZONE_CREATED',
            entity: 'DeliveryZone',
            entityId: zone.id,
            newValue: this.snapshot(zone),
        });
        return zone;
    }
    async update(id, dto, actorId) {
        const before = await this.findOne(id);
        const zone = await this.prisma.deliveryZone.update({
            where: { id },
            data: dto,
        });
        await this.auditLogs.record({
            actorId,
            action: 'DELIVERY_ZONE_UPDATED',
            entity: 'DeliveryZone',
            entityId: id,
            oldValue: this.snapshot(before),
            newValue: this.snapshot(zone),
        });
        return zone;
    }
    async remove(id, actorId) {
        const before = await this.findOne(id);
        const zone = await this.prisma.deliveryZone.update({
            where: { id },
            data: { isActive: false, deletedAt: new Date() },
        });
        await this.auditLogs.record({
            actorId,
            action: 'DELIVERY_ZONE_DELETED',
            entity: 'DeliveryZone',
            entityId: id,
            oldValue: this.snapshot(before),
            newValue: this.snapshot(zone),
        });
        return zone;
    }
    async updateStatus(id, dto, actorId) {
        const before = await this.findOne(id);
        const zone = await this.prisma.deliveryZone.update({
            where: { id },
            data: { isActive: dto.isActive },
        });
        await this.auditLogs.record({
            actorId,
            action: 'DELIVERY_ZONE_STATUS_UPDATED',
            entity: 'DeliveryZone',
            entityId: id,
            oldValue: this.snapshot(before),
            newValue: this.snapshot(zone),
        });
        return zone;
    }
    snapshot(zone) {
        return {
            id: zone.id,
            name: zone.name,
            description: zone.description,
            deliveryFee: Number(zone.deliveryFee),
            isActive: zone.isActive,
            deletedAt: zone.deletedAt?.toISOString() ?? null,
        };
    }
};
exports.DeliveryZonesService = DeliveryZonesService;
exports.DeliveryZonesService = DeliveryZonesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        audit_logs_service_1.AuditLogsService])
], DeliveryZonesService);
//# sourceMappingURL=delivery-zones.service.js.map