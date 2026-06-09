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
exports.CustomersService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const customerInclude = {
    customerProfile: true,
    addresses: {
        where: { deletedAt: null },
        include: { deliveryZone: true },
        orderBy: [{ isDefault: 'desc' }, { createdAt: 'desc' }],
    },
    _count: { select: { orders: true } },
};
let CustomersService = class CustomersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    findAll(vip) {
        const isVip = vip === undefined || vip === '' ? undefined : vip === 'true';
        return this.prisma.user.findMany({
            where: { role: client_1.UserRole.CUSTOMER, deletedAt: null, isVip },
            include: customerInclude,
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOne(id) {
        const customer = await this.prisma.user.findFirst({
            where: { id, role: client_1.UserRole.CUSTOMER, deletedAt: null },
            include: customerInclude,
        });
        if (!customer) {
            throw new common_1.NotFoundException('Customer not found.');
        }
        return customer;
    }
    async findMe(customerId) {
        return this.findOne(customerId);
    }
    async update(id, dto) {
        await this.findOne(id);
        await this.ensureUniqueContact(dto.email, dto.phone, id);
        const user = await this.prisma.user.update({
            where: { id },
            data: {
                name: dto.name,
                email: dto.email,
                phone: dto.phone,
                customerProfile: dto.note === undefined
                    ? undefined
                    : {
                        upsert: {
                            create: { note: dto.note },
                            update: { note: dto.note },
                        },
                    },
            },
            include: customerInclude,
        });
        return user;
    }
    updateMe(customerId, dto) {
        return this.update(customerId, dto);
    }
    async updateVip(id, dto) {
        await this.findOne(id);
        return this.prisma.user.update({
            where: { id },
            data: { isVip: dto.isVip },
            include: customerInclude,
        });
    }
    async findOrders(id) {
        await this.findOne(id);
        return this.prisma.order.findMany({
            where: { customerId: id },
            include: { items: true, payments: true },
            orderBy: { createdAt: 'desc' },
            take: 100,
        });
    }
    async ensureUniqueContact(email, phone, currentId) {
        const or = [];
        if (email)
            or.push({ email });
        if (phone)
            or.push({ phone });
        if (!or.length)
            return;
        const existing = await this.prisma.user.findFirst({
            where: { OR: or, deletedAt: null },
        });
        if (existing && existing.id !== currentId) {
            throw new common_1.ConflictException('Email or phone is already used.');
        }
    }
};
exports.CustomersService = CustomersService;
exports.CustomersService = CustomersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CustomersService);
//# sourceMappingURL=customers.service.js.map