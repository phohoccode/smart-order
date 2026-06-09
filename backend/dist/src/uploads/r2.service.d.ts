import { ConfigService } from '@nestjs/config';
export declare class R2Service {
    private readonly client;
    private readonly bucket;
    private readonly publicBaseUrl;
    constructor(configService: ConfigService);
    uploadProductImage(file: Express.Multer.File): Promise<{
        key: string;
        imageUrl: string;
    }>;
}
