import { BadRequestException, Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateSettingsDto } from './dto/update-settings.dto';
import {
  defaultSystemSettings,
  SystemSettings,
} from './settings.types';

const settingKeys = Object.keys(defaultSystemSettings) as Array<
  keyof SystemSettings
>;

@Injectable()
export class SettingsService {
  constructor(private readonly prisma: PrismaService) {}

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

  async update(dto: UpdateSettingsDto): Promise<SystemSettings> {
    const payload = this.normalize(dto);

    if (Object.keys(payload).length === 0) {
      return this.findAll();
    }

    await this.prisma.$transaction(
      Object.entries(payload).map(([key, value]) =>
        this.prisma.setting.upsert({
          where: { key },
          update: { value: value as Prisma.InputJsonValue },
          create: { key, value: value as Prisma.InputJsonValue },
        }),
      ),
    );

    return this.findAll();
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
      throw new BadRequestException('Tên hiển thị hệ thống không được để trống.');
    }

    return next;
  }
}
