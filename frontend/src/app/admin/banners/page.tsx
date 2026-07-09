import Image from "next/image";
import Link from "next/link";
import { Edit, Images, Plus, Trash2 } from "lucide-react";
import { AdminPagination } from "@/components/admin/admin-pagination";
import { ConfirmDeleteDialog } from "@/components/shared/confirm-delete-dialog";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { deleteBannerAction } from "@/features/banners/actions";
import { getPaginatedBanners } from "@/features/banners/api";

export default async function AdminBannersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const page = Number(params.page ?? 1) || 1;
  const limit = Number(params.limit ?? 10) || 10;
  const banners = await getPaginatedBanners({ limit, page });

  return (
    <div className="space-y-6">
      <PageHeader
        actions={
          <Link className={buttonVariants()} href="/admin/banners/new">
            <Plus className="size-4" />
            Banner mới
          </Link>
        }
        description="Quản lý banner hiển thị ở trang chủ."
        icon={Images}
        title="Banner"
      />
      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="px-4 py-3">Ảnh</th>
              <th className="px-4 py-3">Nội dung</th>
              <th className="px-4 py-3">Thời gian</th>
              <th className="px-4 py-3">Trạng thái</th>
              <th className="px-4 py-3 text-right">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {banners.items.map((banner) => (
              <tr className="border-t" key={banner.id}>
                <td className="px-4 py-3">
                  <div className="relative h-16 w-28 overflow-hidden rounded-md bg-muted">
                    <Image
                      alt={banner.title}
                      className="object-cover"
                      fill
                      src={banner.imageUrl}
                      unoptimized
                    />
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="font-medium">{banner.title}</div>
                  <div className="line-clamp-1 text-xs text-muted-foreground">
                    {banner.description ?? banner.linkUrl ?? "Không có mô tả"}
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {banner.startsAt
                    ? new Date(banner.startsAt).toLocaleDateString("vi-VN")
                    : "Luôn bật"}{" "}
                  -{" "}
                  {banner.endsAt
                    ? new Date(banner.endsAt).toLocaleDateString("vi-VN")
                    : "Không giới hạn"}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge tone={banner.isActive ? "success" : "neutral"}>
                    {banner.isActive ? "Đang bật" : "Đang tắt"}
                  </StatusBadge>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Link
                      className={buttonVariants({
                        size: "sm",
                        variant: "outline",
                      })}
                      href={`/admin/banners/${banner.id}/edit`}
                    >
                      <Edit className="size-4" />
                      Sửa
                    </Link>
                    <ConfirmDeleteDialog
                      action={deleteBannerAction.bind(null, banner.id)}
                      description="Banner sẽ bị tắt và không còn hiển thị ở trang chủ."
                      loadingText="Đang xoá..."
                      trigger={
                        <Button size="sm" type="button" variant="outline">
                          <Trash2 className="size-4" />
                          Xoá
                        </Button>
                      }
                    />
                  </div>
                </td>
              </tr>
            ))}
            {!banners.items.length ? (
              <tr>
                <td
                  className="px-4 py-10 text-center text-muted-foreground"
                  colSpan={5}
                >
                  Chưa có banner.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
      <AdminPagination
        itemLabel="banner"
        limit={banners.meta.limit}
        limitOptions={[5, 10, 20, 50]}
        page={banners.meta.page}
        total={banners.meta.total}
        totalPages={banners.meta.totalPages}
      />
    </div>
  );
}
