import { R2Service } from './r2.service';
export declare class UploadsController {
    private readonly r2Service;
    constructor(r2Service: R2Service);
    uploadProductImage(file?: Express.Multer.File): Promise<{
        key: string;
        imageUrl: string;
    }>;
}
