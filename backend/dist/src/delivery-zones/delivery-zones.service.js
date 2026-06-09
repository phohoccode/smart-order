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
const prisma_service_1 = require("../prisma/prisma.service");
let DeliveryZonesService = class DeliveryZonesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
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
    create(dto) {
        return this.prisma.deliveryZone.create({
            data: {
                name: dto.name,
                description: dto.description,
                deliveryFee: dto.deliveryFee,
                isActive: dto.isActive ?? true,
            },
        });
    }
    async update(id, dto) {
        await this.findOne(id);
        return this.prisma.deliveryZone.update({
            where: { id },
            data: dto,
        });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.deliveryZone.update({
            where: { id },
            data: { isActive: false, deletedAt: new Date() },
        });
    }
    async updateStatus(id, dto) {
        await this.findOne(id);
        return this.prisma.deliveryZone.update({
            where: { id },
            data: { isActive: dto.isActive },
        });
    }
};
exports.DeliveryZonesService = DeliveryZonesService;
exports.DeliveryZonesService = DeliveryZonesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DeliveryZonesService);
//# sourceMappingURL=delivery-zones.service.js.map