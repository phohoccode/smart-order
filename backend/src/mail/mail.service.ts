import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createTransport, Transporter } from 'nodemailer';
import { PrismaService } from '../prisma/prisma.service';
import { SettingsService } from '../settings/settings.service';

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
    private readonly settingsService: SettingsService,
  ) {}

  async send(input: SendMailInput) {
    if (!input.to) {
      return this.logEmail(input, 'SKIPPED', 'Missing recipient email.');
    }

    const transporter = this.getTransporter();
    if (!transporter) {
      return this.logEmail(input, 'SKIPPED', 'SMTP is not configured.');
    }

    const brandName = await this.getBrandName();
    try {
      await transporter.sendMail({
        from:
          this.config.get<string>('SMTP_FROM') ??
          `${brandName} <no-reply@smartorder.local>`,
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

  async sendStaffAccountCreated(
    to: string | null | undefined,
    name: string,
    password?: string,
  ) {
    const brandName = await this.getBrandName();
    return this.send({
      to,
      subject: `${brandName} staff account is ready`,
      text: `Xin chào ${name}, tài khoản nhân viên ${brandName} của bạn đã được tạo.${password ? ` Mật khẩu tạm thời: ${password}` : ''}`,
    });
  }

  async sendPasswordReset(
    to: string | null | undefined,
    name: string,
    resetUrl: string,
  ) {
    const brandName = await this.getBrandName();
    return this.send({
      to,
      subject: `${brandName} password reset`,
      text: `Xin chào ${name}, dùng liên kết sau để đặt lại mật khẩu trong 15 phút: ${resetUrl}`,
      html: `<p>Xin chào ${name},</p><p>Dùng liên kết sau để đặt lại mật khẩu trong 15 phút:</p><p><a href="${resetUrl}">Đặt lại mật khẩu</a></p>`,
    });
  }

  async sendOrderCreated(
    to: string | null | undefined,
    orderCode: string,
    totalAmount: number,
  ) {
    const brandName = await this.getBrandName();
    return this.send({
      to,
      subject: `${brandName} đã nhận đơn ${orderCode}`,
      text: `Đơn hàng ${orderCode} đã được tạo thành công. Tổng tiền: ${totalAmount.toLocaleString('vi-VN')} VND.`,
    });
  }

  async sendPaymentSuccess(
    to: string | null | undefined,
    orderCode: string,
    amount: number,
  ) {
    const brandName = await this.getBrandName();
    return this.send({
      to,
      subject: `${brandName} đã nhận thanh toán cho ${orderCode}`,
      text: `Chúng tôi đã nhận thanh toán cho đơn ${orderCode}. Số tiền: ${amount.toLocaleString('vi-VN')} VND.`,
    });
  }

  async sendOrderCancelled(to: string | null | undefined, orderCode: string) {
    const brandName = await this.getBrandName();
    return this.send({
      to,
      subject: `${brandName} đã huỷ đơn ${orderCode}`,
      text: `Đơn hàng ${orderCode} đã được huỷ.`,
    });
  }

  async sendOrderCompleted(to: string | null | undefined, orderCode: string) {
    const brandName = await this.getBrandName();
    return this.send({
      to,
      subject: `${brandName} đã hoàn tất đơn ${orderCode}`,
      text: `Đơn hàng ${orderCode} đã hoàn tất. Cảm ơn bạn đã đặt hàng tại ${brandName}.`,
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

  private async getBrandName() {
    try {
      const settings = await this.settingsService.findAll();
      return (
        settings.systemDisplayName?.trim() ||
        settings.storeName?.trim() ||
        'SmartOrder'
      );
    } catch {
      return 'SmartOrder';
    }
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
