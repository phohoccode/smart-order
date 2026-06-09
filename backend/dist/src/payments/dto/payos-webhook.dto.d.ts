export declare class PayosWebhookDto {
    providerRef: string;
    transactionId?: string;
    status: 'PAID' | 'FAILED' | 'CANCELLED';
    amount?: number;
    checksum?: string;
}
