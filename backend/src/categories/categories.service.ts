import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { createSlug } from '../common/utils/slug';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

type FindCategoriesQuery = {
  isActive?: string;
  limit?: number | string;
  page?: number | string;
  search?: string;
};

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: FindCategoriesQuery = {}) {
    const isActive =
      query.isActive === undefined || query.isActive === ''
        ? undefined
        : query.isActive === 'true';
    const search = query.search?.trim();
    const where: Prisma.CategoryWhereInput = {
      deletedAt: null,
      isActive,
      OR: search
        ? [
            { name: { contains: search } },
            { slug: { contains: search } },
            { description: { contains: search } },
          ]
        : undefined,
    };
    const hasPagination =
      query.page !== undefined ||
      query.limit !== undefined ||
      query.search !== undefined ||
      query.isActive !== undefined;

    if (!hasPagination) {
      return this.prisma.category.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        include: { _count: { select: { products: true } } },
      });
    }

    const requestedPage = Math.max(1, Number(query.page ?? 1) || 1);
    const limit = Math.min(50, Math.max(1, Number(query.limit ?? 10) || 10));
    const total = await this.prisma.category.count({ where });
    const totalPages = Math.ceil(total / limit);
    const page = totalPages === 0 ? 1 : Math.min(requestedPage, totalPages);
    const skip = (page - 1) * limit;

    const items = await this.prisma.category.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
      include: { _count: { select: { products: true } } },
    });

    return {
      items,
      meta: {
        page,
        limit,
        total,
        totalPages,
      },
    };
  }

  async findOne(id: string) {
    const category = await this.prisma.category.findFirst({
      where: { id, deletedAt: null },
    });

    if (!category) {
      throw new NotFoundException('Category not found.');
    }

    return category;
  }

  async create(dto: CreateCategoryDto) {
    const slug = dto.slug?.trim() || createSlug(dto.name);
    await this.ensureSlugAvailable(slug);

    return this.prisma.category.create({
      data: {
        name: dto.name,
        slug,
        description: dto.description,
        isActive: dto.isActive ?? true,
      },
    });
  }

  async update(id: string, dto: UpdateCategoryDto) {
    await this.findOne(id);

    const slug =
      dto.slug?.trim() || (dto.name ? createSlug(dto.name) : undefined);

    if (slug) {
      await this.ensureSlugAvailable(slug, id);
    }

    return this.prisma.category.update({
      where: { id },
      data: {
        name: dto.name,
        slug,
        description: dto.description,
        isActive: dto.isActive,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.category.update({
      where: { id },
      data: { deletedAt: new Date(), isActive: false },
    });
  }

  private async ensureSlugAvailable(slug: string, currentId?: string) {
    const existing = await this.prisma.category.findUnique({ where: { slug } });

    if (existing && existing.id !== currentId) {
      throw new ConflictException('Category slug already exists.');
    }
  }
}
