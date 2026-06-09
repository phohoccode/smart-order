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
exports.StaffPosController = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const current_user_decorator_1 = require("../common/decorators/current-user.decorator");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const create_pos_order_dto_1 = require("./dto/create-pos-order.dto");
const staff_pos_service_1 = require("./staff-pos.service");
let StaffPosController = class StaffPosController {
    staffPosService;
    constructor(staffPosService) {
        this.staffPosService = staffPosService;
    }
    findProducts(query) {
        return this.staffPosService.findProducts(query);
    }
    createOrder(user, dto) {
        return this.staffPosService.createOrder(user.id, dto);
    }
};
exports.StaffPosController = StaffPosController;
__decorate([
    (0, common_1.Get)('products'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], StaffPosController.prototype, "findProducts", null);
__decorate([
    (0, common_1.Post)('orders'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_pos_order_dto_1.CreatePosOrderDto]),
    __metadata("design:returntype", void 0)
], StaffPosController.prototype, "createOrder", null);
exports.StaffPosController = StaffPosController = __decorate([
    (0, common_1.Controller)('staff/pos'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.UserRole.STAFF, client_1.UserRole.ADMIN),
    __metadata("design:paramtypes", [staff_pos_service_1.StaffPosService])
], StaffPosController);
//# sourceMappingURL=staff-pos.controller.js.map