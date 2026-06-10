import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createTransport, Transporter } from 'nodemailer';
import { PrismaService } from '../prisma/prisma.service';

export type SendMailInput = {
  to?: string | null;
  subject: string;
  text: string;
  html?: string;
};

@Injectable()
export class MailService {
  private transporter?: Transporter;

  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
  ) {}

  async send(input: SendMailInput) {
    if (!input.to) {
      return this.logEmail(input, 'SKIPPED', 'Missing recipient email.');
    }

    const transporter = this.getTransporter();
    if (!transporter) {
      return this.logEmail(input, 'SKIPPED', 'SMTP is not configured.');
    }

    try {
      await transporter.sendMail({
        from:
          this.config.get<string>('SMTP_FROM') ??
          'SmartOrder <no-reply@smartorder.local>',
        to: input.to,
        subject: input.subject,
        text: input.text,
        html: input.html,
      });
      return this.logEmail(input, 'SENT');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unknown mail error.';
      return this.logEmail(input, 'FAILED', message);
    }
  }

  sendStaffAccountCreated(
    to: string | null | undefined,
    name: string,
    password?: string,
  ) {
    return this.send({
      to,
      subject: 'Your SmartOrder staff account is ready',
      text: `Hello ${name}, your SmartOrder staff account has been created.${password ? ` Temporary password: ${password}` : ''}`,
    });
  }

  sendOrderCreated(
    to: string | null | undefined,
    orderCode: string,
    totalAmount: number,
  ) {
    return this.send({
      to,
      subject: `Order ${orderCode} created`,
      text: `Your order ${orderCode} has been created successfully. Total: ${totalAmount.toLocaleString('vi-VN')} VND.`,
    });
  }

  sendPaymentSuccess(
    to: string | null | undefined,
    orderCode: string,
    amount: number,
  ) {
    return this.send({
      to,
      subject: `Payment received for ${orderCode}`,
      text: `We received your payment for order ${orderCode}. Amount: ${amount.toLocaleString('vi-VN')} VND.`,
    });
  }

  sendOrderCancelled(to: string | null | undefined, orderCode: string) {
    return this.send({
      to,
      subject: `Order ${orderCode} cancelled`,
      text: `Order ${orderCode} has been cancelled.`,
    });
  }

  sendOrderCompleted(to: string | null | undefined, orderCode: string) {
    return this.send({
      to,
      subject: `Order ${orderCode} completed`,
      text: `Order ${orderCode} has been completed. Thank you for ordering with SmartOrder.`,
    });
  }

  private getTransporter() {
    if (this.transporter) return this.transporter;

    const host = this.config.get<string>('SMTP_HOST');
    const port = Number(this.config.get<string>('SMTP_PORT') ?? 0);
    const user = this.config.get<string>('SMTP_USER');
    const pass = this.config.get<string>('SMTP_PASS');

    if (!host || !port) return undefined;

    this.transporter = createTransport({
      host,
      port,
      secure: this.config.get<string>('SMTP_SECURE') === 'true',
      auth: user && pass ? { user, pass } : undefined,
    });

    return this.transporter;
  }

  private logEmail(input: SendMailInput, status: string, error?: string) {
    return this.prisma.emailLog.create({
      data: {
        to: input.to ?? '',
        subject: input.subject,
        status,
        error,
      },
    });
  }
}
