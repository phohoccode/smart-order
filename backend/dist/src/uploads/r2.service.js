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
exports.R2Service = void 0;
const node_crypto_1 = require("node:crypto");
const node_path_1 = require("node:path");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const client_s3_1 = require("@aws-sdk/client-s3");
const allowedExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp']);
let R2Service = class R2Service {
    client;
    bucket;
    publicBaseUrl;
    constructor(configService) {
        const accountId = configService.getOrThrow('R2_ACCOUNT_ID');
        const accessKeyId = configService.getOrThrow('R2_ACCESS_KEY_ID');
        const secretAccessKey = configService.getOrThrow('R2_SECRET_ACCESS_KEY');
        this.bucket = configService.getOrThrow('R2_BUCKET_NAME');
        this.publicBaseUrl = configService
            .getOrThrow('R2_PUBLIC_BASE_URL')
            .replace(/\/$/, '');
        this.client = new client_s3_1.S3Client({
            region: 'auto',
            endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
            credentials: {
                accessKeyId,
                secretAccessKey,
            },
        });
    }
    async uploadProductImage(file) {
        const extension = (0, node_path_1.extname)(file.originalname).toLowerCase();
        const safeExtension = allowedExtensions.has(extension) ? extension : '.jpg';
        const key = `product-images/${new Date().getFullYear()}/${(0, node_crypto_1.randomUUID)()}${safeExtension}`;
        await this.client.send(new client_s3_1.PutObjectCommand({
            Bucket: this.bucket,
            Key: key,
            Body: file.buffer,
            ContentType: file.mimetype,
        }));
        return {
            key,
            imageUrl: `${this.publicBaseUrl}/${key}`,
        };
    }
};
exports.R2Service = R2Service;
exports.R2Service = R2Service = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], R2Service);
//# sourceMappingURL=r2.service.js.map