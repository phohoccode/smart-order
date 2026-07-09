import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import {
  buildPaginationMeta,
  parsePagination,
} from '../common/utils/pagination';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';

const addressInclude = { deliveryZone: true };
const MAX_CUSTOMER_ADDRESS_COUNT = 10;

type AddressWithDeliveryZone = Prisma.CustomerAddressGetPayload<{
  include: typeof addressInclude;
}>;

type PaginationQuery = {
  limit?: number | string;
  page?: number | string;
};

@Injectable()
export class AddressesService {
  constructor(private readonly prisma: PrismaService) {}

  async findMy(customerId: string, query?: PaginationQuery) {
    const { limit, page, skip } = parsePagination(query, {
      defaultLimit: 5,
      maxLimit: 50,
    });
    const where = { customerId, deletedAt: null };
    const [items, total] = await this.prisma.$transaction([
      this.prisma.customerAddress.findMany({
        where,
        include: addressInclude,
        orderBy: [{ isDefault: 'desc' }, { createdAt: 'desc' }],
        skip,
        take: limit,
      }),
      this.prisma.customerAddress.count({ where }),
    ]);

    return {
      items: items.map((item) => this.withDeliveryZoneAvailability(item)),
      meta: buildPaginationMeta({ page, limit }, total),
    };
  }

  async create(customerId: string, dto: CreateAddressDto) {
    await this.ensureActiveZone(dto.deliveryZoneId);

    return this.prisma.$transaction(async (tx) => {
      const existingCount = await tx.customerAddress.count({
        where: { customerId, deletedAt: null },
      });

      if (existingCount >= MAX_CUSTOMER_ADDRESS_COUNT) {
        throw new BadRequestException(
          'Bạn chỉ có thể lưu tối đa 10 địa chỉ giao hàng.',
        );
      }

      const shouldBeDefault = dto.isDefault ?? existingCount === 0;

      if (shouldBeDefault) {
        await tx.customerAddress.updateMany({
          where: { customerId, deletedAt: null },
          data: { isDefault: false },
        });
      }

      const created = await tx.customerAddress.create({
        data: {
          customerId,
          receiverName: dto.receiverName,
          phone: dto.phone,
          addressLine: dto.addressLine,
          note: dto.note,
          deliveryZoneId: dto.deliveryZoneId,
          isDefault: shouldBeDefault,
        },
        include: addressInclude,
      });

      return this.withDeliveryZoneAvailability(created);
    });
  }

  async update(customerId: string, id: string, dto: UpdateAddressDto) {
    const address = await this.findOwnedAddress(customerId, id);

    if (dto.deliveryZoneId) {
      await this.ensureActiveZone(dto.deliveryZoneId);
    }

    return this.prisma.$transaction(async (tx) => {
      if (dto.isDefault) {
        await tx.customerAddress.updateMany({
          where: { customerId, deletedAt: null },
          data: { isDefault: false },
        });
      }

      const updated = await tx.customerAddress.update({
        where: { id: address.id },
        data: dto,
        include: addressInclude,
      });

      return this.withDeliveryZoneAvailability(updated);
    });
  }

  async remove(customerId: string, id: string) {
    const address = await this.findOwnedAddress(customerId, id);

    const removed = await this.prisma.customerAddress.update({
      where: { id: address.id },
      data: { isDefault: false, deletedAt: new Date() },
      include: addressInclude,
    });

    return this.withDeliveryZoneAvailability(removed);
  }

  async setDefault(customerId: string, id: string) {
    const address = await this.findOwnedAddress(customerId, id);

    return this.prisma.$transaction(async (tx) => {
      await tx.customerAddress.updateMany({
        where: { customerId, deletedAt: null },
        data: { isDefault: false },
      });

      const updated = await tx.customerAddress.update({
        where: { id: address.id },
        data: { isDefault: true },
        include: addressInclude,
      });

      return this.withDeliveryZoneAvailability(updated);
    });
  }

  private async findOwnedAddress(customerId: string, id: string) {
    const address = await this.prisma.customerAddress.findFirst({
      where: { id, customerId, deletedAt: null },
    });

    if (!address) {
      throw new NotFoundException('Địa chỉ không tồn tại.');
    }

    return address;
  }

  private async ensureActiveZone(deliveryZoneId: string) {
    const zone = await this.prisma.deliveryZone.findFirst({
      where: { id: deliveryZoneId, isActive: true, deletedAt: null },
    });

    if (!zone) {
      throw new BadRequestException(
        'Khu vực giao hàng đã ngừng hoạt động. Vui lòng chọn khu vực khác.',
      );
    }
  }

  private withDeliveryZoneAvailability<T extends AddressWithDeliveryZone>(
    address: T,
  ) {
    return {
      ...address,
      isDeliveryZoneAvailable: Boolean(
        address.deliveryZone?.isActive && !address.deliveryZone?.deletedAt,
      ),
    };
  }
}
