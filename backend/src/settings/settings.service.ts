import { BadRequestException, Injectable } from '@nestjs/common';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateSettingsDto } from './dto/update-settings.dto';
import { defaultSystemSettings, SystemSettings } from './settings.types';

const settingKeys = Object.keys(defaultSystemSettings) as Array<
  keyof SystemSettings
>;

const publicSettingKeys: Array<keyof SystemSettings> = [
  'storeName',
  'storePhone',
  'storeEmail',
  'storeAddress',
  'storeDescription',
  'onlineOrderingEnabled',
  'minimumOrderValue',
  'defaultPreparationMinutes',
  'customerCancelPendingEnabled',
  'deliveryEnabled',
  'defaultDeliveryFee',
  'freeDeliveryThreshold',
  'deliveryNote',
  'cashPaymentEnabled',
  'qrPaymentEnabled',
  'payosPaymentEnabled',
  'systemDisplayName',
  'primaryAccentColor',
  'showStoreStatusBadge',
  'storeStatus',
  'customerAnnouncement',
  'aiRecommendationEnabled',
];

@Injectable()
export class SettingsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogs: AuditLogsService,
  ) {}

  async findAll(): Promise<SystemSettings> {
    const rows = await this.prisma.setting.findMany({
      where: { key: { in: settingKeys } },
    });

    return rows.reduce<SystemSettings>(
      (settings, row) => ({
        ...settings,
        [row.key]: row.value,
      }),
      { ...defaultSystemSettings },
    );
  }

  async findPublic(): Promise<Partial<SystemSettings>> {
    const settings = await this.findAll();

    return publicSettingKeys.reduce<Partial<SystemSettings>>(
      (publicSettings, key) => ({
        ...publicSettings,
        [key]: settings[key],
      }),
      {},
    );
  }

  async update(
    dto: UpdateSettingsDto,
    actorId?: string,
  ): Promise<SystemSettings> {
    const payload = this.normalize(dto);

    if (Object.keys(payload).length === 0) {
      return this.findAll();
    }

    const before = await this.findAll();
    await this.prisma.$transaction(
      Object.entries(payload).map(([key, value]) =>
        this.prisma.setting.upsert({
          where: { key },
          update: { value: value },
          create: { key, value: value },
        }),
      ),
    );

    const after = await this.findAll();
    await this.auditLogs.record({
      actorId,
      action: 'SETTINGS_UPDATED',
      entity: 'Setting',
      oldValue: before,
      newValue: after,
    });

    return after;
  }

  private normalize(dto: UpdateSettingsDto): Partial<SystemSettings> {
    const next: Partial<SystemSettings> = {};

    for (const key of settingKeys) {
      const value = dto[key];
      if (value !== undefined) {
        next[key] = value as never;
      }
    }

    if (next.storeName !== undefined && next.storeName.trim().length === 0) {
      throw new BadRequestException('Tên cửa hàng không được để trống.');
    }

    if (
      next.systemDisplayName !== undefined &&
      next.systemDisplayName.trim().length === 0
    ) {
      throw new BadRequestException(
        'Tên hiển thị hệ thống không được để trống.',
      );
    }

    return next;
  }
}
