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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeliveryZonesController = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const current_user_decorator_1 = require("../common/decorators/current-user.decorator");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const delivery_zones_service_1 = require("./delivery-zones.service");
const create_delivery_zone_dto_1 = require("./dto/create-delivery-zone.dto");
const update_delivery_zone_status_dto_1 = require("./dto/update-delivery-zone-status.dto");
const update_delivery_zone_dto_1 = require("./dto/update-delivery-zone.dto");
let DeliveryZonesController = class DeliveryZonesController {
    deliveryZonesService;
    constructor(deliveryZonesService) {
        this.deliveryZonesService = deliveryZonesService;
    }
    findAll(active, page, limit) {
        return this.deliveryZonesService.findAll({ active, page, limit });
    }
    findOne(id) {
        return this.deliveryZonesService.findOne(id);
    }
    create(user, dto) {
        return this.deliveryZonesService.create(dto, user.id);
    }
    update(user, id, dto) {
        return this.deliveryZonesService.update(id, dto, user.id);
    }
    remove(user, id) {
        return this.deliveryZonesService.remove(id, user.id);
    }
    updateStatus(user, id, dto) {
        return this.deliveryZonesService.updateStatus(id, dto, user.id);
    }
};
exports.DeliveryZonesController = DeliveryZonesController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('active')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], DeliveryZonesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DeliveryZonesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.UserRole.ADMIN),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_delivery_zone_dto_1.CreateDeliveryZoneDto]),
    __metadata("design:returntype", void 0)
], DeliveryZonesController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.UserRole.ADMIN),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, update_delivery_zone_dto_1.UpdateDeliveryZoneDto]),
    __metadata("design:returntype", void 0)
], DeliveryZonesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.UserRole.ADMIN),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], DeliveryZonesController.prototype, "remove", null);
__decorate([
    (0, common_1.Patch)(':id/status'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.UserRole.ADMIN),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, update_delivery_zone_status_dto_1.UpdateDeliveryZoneStatusDto]),
    __metadata("design:returntype", void 0)
], DeliveryZonesController.prototype, "updateStatus", null);
exports.DeliveryZonesController = DeliveryZonesController = __decorate([
    (0, common_1.Controller)('delivery-zones'),
    __metadata("design:paramtypes", [delivery_zones_service_1.DeliveryZonesService])
], DeliveryZonesController);
//# sourceMappingURL=delivery-zones.controller.js.map