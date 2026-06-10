import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
export type SendMailInput = {
    to?: string | null;
    subject: string;
    text: string;
    html?: string;
};
export declare class MailService {
    private readonly prisma;
    private readonly config;
    private transporter?;
    constructor(prisma: PrismaService, config: ConfigService);
    send(input: SendMailInput): Promise<{
        id: string;
        status: string;
        createdAt: Date;
        to: string;
        subject: string;
        error: string | null;
    }>;
    sendStaffAccountCreated(to: string | null | undefined, name: string, password?: string): Promise<{
        id: string;
        status: string;
        createdAt: Date;
        to: string;
        subject: string;
        error: string | null;
    }>;
    sendOrderCreated(to: string | null | undefined, orderCode: string, totalAmount: number): Promise<{
        id: string;
        status: string;
        createdAt: Date;
        to: string;
        subject: string;
        error: string | null;
    }>;
    sendPaymentSuccess(to: string | null | undefined, orderCode: string, amount: number): Promise<{
        id: string;
        status: string;
        createdAt: Date;
        to: string;
        subject: string;
        error: string | null;
    }>;
    sendOrderCancelled(to: string | null | undefined, orderCode: string): Promise<{
        id: string;
        status: string;
        createdAt: Date;
        to: string;
        subject: string;
        error: string | null;
    }>;
    sendOrderCompleted(to: string | null | undefined, orderCode: string): Promise<{
        id: string;
        status: string;
        createdAt: Date;
        to: string;
        subject: string;
        error: string | null;
    }>;
    private getTransporter;
    private logEmail;
}
