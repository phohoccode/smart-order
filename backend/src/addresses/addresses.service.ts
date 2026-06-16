import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';

const addressInclude = { deliveryZone: true };
const MAX_CUSTOMER_ADDRESS_COUNT = 10;

type PaginationQuery = {
  limit?: string;
  page?: string;
};

function parsePagination(query?: PaginationQuery, defaultLimit = 5) {
  const page = Math.max(1, Number(query?.page) || 1);
  const requestedLimit = Math.max(1, Number(query?.limit) || defaultLimit);
  const limit = Math.min(requestedLimit, 50);
  return {
    limit,
    page,
    skip: (page - 1) * limit,
  };
}

@Injectable()
export class AddressesService {
  constructor(private readonly prisma: PrismaService) {}

  async findMy(customerId: string, query?: PaginationQuery) {
    const { limit, page, skip } = parsePagination(query, 5);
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
      items,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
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

      return tx.customerAddress.create({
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

      return tx.customerAddress.update({
        where: { id: address.id },
        data: dto,
        include: addressInclude,
      });
    });
  }

  async remove(customerId: string, id: string) {
    const address = await this.findOwnedAddress(customerId, id);

    return this.prisma.customerAddress.update({
      where: { id: address.id },
      data: { isDefault: false, deletedAt: new Date() },
      include: addressInclude,
    });
  }

  async setDefault(customerId: string, id: string) {
    const address = await this.findOwnedAddress(customerId, id);

    return this.prisma.$transaction(async (tx) => {
      await tx.customerAddress.updateMany({
        where: { customerId, deletedAt: null },
        data: { isDefault: false },
      });

      return tx.customerAddress.update({
        where: { id: address.id },
        data: { isDefault: true },
        include: addressInclude,
      });
    });
  }

  private async findOwnedAddress(customerId: string, id: string) {
    const address = await this.prisma.customerAddress.findFirst({
      where: { id, customerId, deletedAt: null },
    });

    if (!address) {
      throw new NotFoundException('Address not found.');
    }

    return address;
  }

  private async ensureActiveZone(deliveryZoneId: string) {
    const zone = await this.prisma.deliveryZone.findFirst({
      where: { id: deliveryZoneId, isActive: true, deletedAt: null },
    });

    if (!zone) {
      throw new BadRequestException('Khu vực giao hàng hiện không hoạt động.');
    }
  }
}
