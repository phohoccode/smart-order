"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const addresses_module_1 = require("./addresses/addresses.module");
const ai_module_1 = require("./ai/ai.module");
const audit_logs_module_1 = require("./audit-logs/audit-logs.module");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const attendances_module_1 = require("./attendances/attendances.module");
const auth_module_1 = require("./auth/auth.module");
const carts_module_1 = require("./carts/carts.module");
const categories_module_1 = require("./categories/categories.module");
const customers_module_1 = require("./customers/customers.module");
const delivery_zones_module_1 = require("./delivery-zones/delivery-zones.module");
const mail_module_1 = require("./mail/mail.module");
const orders_module_1 = require("./orders/orders.module");
const payments_module_1 = require("./payments/payments.module");
const products_module_1 = require("./products/products.module");
const promotions_module_1 = require("./promotions/promotions.module");
const public_catalog_module_1 = require("./public-catalog/public-catalog.module");
const revenue_module_1 = require("./revenue/revenue.module");
const settings_module_1 = require("./settings/settings.module");
const staff_module_1 = require("./staff/staff.module");
const staff_pos_module_1 = require("./staff-pos/staff-pos.module");
const uploads_module_1 = require("./uploads/uploads.module");
const prisma_module_1 = require("./prisma/prisma.module");
const users_module_1 = require("./users/users.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            prisma_module_1.PrismaModule,
            users_module_1.UsersModule,
            auth_module_1.AuthModule,
            categories_module_1.CategoriesModule,
            products_module_1.ProductsModule,
            public_catalog_module_1.PublicCatalogModule,
            revenue_module_1.RevenueModule,
            settings_module_1.SettingsModule,
            carts_module_1.CartsModule,
            orders_module_1.OrdersModule,
            payments_module_1.PaymentsModule,
            promotions_module_1.PromotionsModule,
            staff_module_1.StaffModule,
            staff_pos_module_1.StaffPosModule,
            attendances_module_1.AttendancesModule,
            customers_module_1.CustomersModule,
            delivery_zones_module_1.DeliveryZonesModule,
            addresses_module_1.AddressesModule,
            ai_module_1.AiModule,
            audit_logs_module_1.AuditLogsModule,
            mail_module_1.MailModule,
            uploads_module_1.UploadsModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map