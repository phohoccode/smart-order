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
exports.MailService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nodemailer_1 = require("nodemailer");
const prisma_service_1 = require("../prisma/prisma.service");
let MailService = class MailService {
    prisma;
    config;
    transporter;
    constructor(prisma, config) {
        this.prisma = prisma;
        this.config = config;
    }
    async send(input) {
        if (!input.to) {
            return this.logEmail(input, 'SKIPPED', 'Missing recipient email.');
        }
        const transporter = this.getTransporter();
        if (!transporter) {
            return this.logEmail(input, 'SKIPPED', 'SMTP is not configured.');
        }
        try {
            await transporter.sendMail({
                from: this.config.get('SMTP_FROM') ??
                    'SmartOrder <no-reply@smartorder.local>',
                to: input.to,
                subject: input.subject,
                text: input.text,
                html: input.html,
            });
            return this.logEmail(input, 'SENT');
        }
        catch (error) {
            const message = error instanceof Error ? error.message : 'Unknown mail error.';
            return this.logEmail(input, 'FAILED', message);
        }
    }
    sendStaffAccountCreated(to, name, password) {
        return this.send({
            to,
            subject: 'Your SmartOrder staff account is ready',
            text: `Hello ${name}, your SmartOrder staff account has been created.${password ? ` Temporary password: ${password}` : ''}`,
        });
    }
    sendOrderCreated(to, orderCode, totalAmount) {
        return this.send({
            to,
            subject: `Order ${orderCode} created`,
            text: `Your order ${orderCode} has been created successfully. Total: ${totalAmount.toLocaleString('vi-VN')} VND.`,
        });
    }
    sendPaymentSuccess(to, orderCode, amount) {
        return this.send({
            to,
            subject: `Payment received for ${orderCode}`,
            text: `We received your payment for order ${orderCode}. Amount: ${amount.toLocaleString('vi-VN')} VND.`,
        });
    }
    sendOrderCancelled(to, orderCode) {
        return this.send({
            to,
            subject: `Order ${orderCode} cancelled`,
            text: `Order ${orderCode} has been cancelled.`,
        });
    }
    sendOrderCompleted(to, orderCode) {
        return this.send({
            to,
            subject: `Order ${orderCode} completed`,
            text: `Order ${orderCode} has been completed. Thank you for ordering with SmartOrder.`,
        });
    }
    getTransporter() {
        if (this.transporter)
            return this.transporter;
        const host = this.config.get('SMTP_HOST');
        const port = Number(this.config.get('SMTP_PORT') ?? 0);
        const user = this.config.get('SMTP_USER');
        const pass = this.config.get('SMTP_PASS');
        if (!host || !port)
            return undefined;
        this.transporter = (0, nodemailer_1.createTransport)({
            host,
            port,
            secure: this.config.get('SMTP_SECURE') === 'true',
            auth: user && pass ? { user, pass } : undefined,
        });
        return this.transporter;
    }
    logEmail(input, status, error) {
        return this.prisma.emailLog.create({
            data: {
                to: input.to ?? '',
                subject: input.subject,
                status,
                error,
            },
        });
    }
};
exports.MailService = MailService;
exports.MailService = MailService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        config_1.ConfigService])
], MailService);
//# sourceMappingURL=mail.service.js.map