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

const SETTINGS_CACHE_TTL_MS = 30_000;

type SettingsCacheEntry<T> = {
  expiresAt: number;
  value: T;
};

@Injectable()
export class SettingsService {
  private allSettingsCache?: SettingsCacheEntry<SystemSettings>;
  private publicSettingsCache?: SettingsCacheEntry<Partial<SystemSettings>>;

  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogs: AuditLogsService,
  ) {}

  async findAll(): Promise<SystemSettings> {
    const cached = this.readCache(this.allSettingsCache);
    if (cached) return cached;

    const rows = await this.prisma.setting.findMany({
      where: { key: { in: settingKeys } },
    });

    const settings = rows.reduce<SystemSettings>(
      (settings, row) => ({
        ...settings,
        [row.key]: row.value,
      }),
      { ...defaultSystemSettings },
    );

    this.allSettingsCache = this.writeCache(settings);
    return settings;
  }

  async findPublic(): Promise<Partial<SystemSettings>> {
    const cached = this.readCache(this.publicSettingsCache);
    if (cached) return cached;

    const settings = await this.findAll();

    const publicSettings = publicSettingKeys.reduce<Partial<SystemSettings>>(
      (publicSettings, key) => ({
        ...publicSettings,
        [key]: settings[key],
      }),
      {},
    );

    this.publicSettingsCache = this.writeCache(publicSettings);
    return publicSettings;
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
    this.clearCache();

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

  private readCache<T>(entry?: SettingsCacheEntry<T>) {
    if (!entry || entry.expiresAt <= Date.now()) return null;
    return entry.value;
  }

  private writeCache<T>(value: T): SettingsCacheEntry<T> {
    return {
      expiresAt: Date.now() + SETTINGS_CACHE_TTL_MS,
      value,
    };
  }

  private clearCache() {
    this.allSettingsCache = undefined;
    this.publicSettingsCache = undefined;
  }
}
