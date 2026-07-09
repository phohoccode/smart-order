export type Banner = {
  id: string;
  title: string;
  description: string | null;
  imageUrl: string;
  linkUrl: string | null;
  sortOrder: number;
  isActive: boolean;
  startsAt: string | null;
  endsAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type PaginatedBanners = {
  items: Banner[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};
