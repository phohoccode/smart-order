"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getLabel } from "@/constants/labels";

type FilterValue = string | undefined;

function updateQuery(
  searchParams: URLSearchParams,
  values: Record<string, FilterValue>,
) {
  const params = new URLSearchParams(searchParams.toString());

  Object.entries(values).forEach(([key, value]) => {
    const trimmedValue = value?.trim();
    if (trimmedValue) params.set(key, trimmedValue);
    else params.delete(key);
  });

  params.set("page", "1");

  return params.toString();
}

function useFilterNavigation() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  function applyFilter(values: Record<string, FilterValue>) {
    startTransition(() => {
      const query = updateQuery(searchParams, values);
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    });
  }

  return { applyFilter, isPending };
}

export function AdminProductFilterForm({
  categories,
  initialCategoryId,
  initialSearch,
  initialStatus,
  statusLabels,
  statuses,
}: {
  categories: Array<{ id: string; name: string }>;
  initialCategoryId: string;
  initialSearch: string;
  initialStatus: string;
  statusLabels?: Record<string, string>;
  statuses: string[];
}) {
  const { applyFilter, isPending } = useFilterNavigation();
  const [search, setSearch] = useState(initialSearch);
  const [categoryId, setCategoryId] = useState(initialCategoryId);
  const [status, setStatus] = useState(initialStatus);

  return (
    <form
      className="grid gap-3 rounded-lg border p-4 md:grid-cols-[1fr_220px_180px_auto]"
      onSubmit={(event) => {
        event.preventDefault();
        applyFilter({ categoryId, search, status });
      }}
    >
      <Input
        name="search"
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Tìm kiếm sản phẩm"
        value={search}
      />
      <select
        className="h-11 rounded-lg border border-input bg-card px-3 text-sm"
        name="categoryId"
        onChange={(event) => setCategoryId(event.target.value)}
        value={categoryId}
      >
        <option value="">Tất cả danh mục</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>
      <select
        className="h-11 rounded-lg border border-input bg-card px-3 text-sm"
        name="status"
        onChange={(event) => setStatus(event.target.value)}
        value={status}
      >
        {statuses.map((item) => (
          <option key={item} value={item === "ALL" ? "" : item}>
            {getLabel(statusLabels ?? {}, item, item)}
          </option>
        ))}
      </select>
      <Button disabled={isPending} type="submit">
        {isPending ? "Đang lọc..." : "Lọc"}
      </Button>
    </form>
  );
}

export function AdminCategoryFilterForm({
  initialIsActive,
  initialSearch,
}: {
  initialIsActive: string;
  initialSearch: string;
}) {
  const { applyFilter, isPending } = useFilterNavigation();
  const [search, setSearch] = useState(initialSearch);
  const [isActive, setIsActive] = useState(initialIsActive);

  return (
    <form
      className="grid gap-3 rounded-lg border p-4 md:grid-cols-[minmax(0,1fr)_220px_auto]"
      onSubmit={(event) => {
        event.preventDefault();
        applyFilter({ isActive, search });
      }}
    >
      <Input
        name="search"
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Tìm kiếm danh mục"
        value={search}
      />
      <select
        className="h-11 rounded-lg border border-input bg-card px-3 text-sm"
        name="isActive"
        onChange={(event) => setIsActive(event.target.value)}
        value={isActive}
      >
        <option value="">Tất cả trạng thái</option>
        <option value="true">Đang hoạt động</option>
        <option value="false">Tạm ẩn</option>
      </select>
      <Button className="md:w-28" disabled={isPending} type="submit">
        {isPending ? "Đang lọc..." : "Lọc"}
      </Button>
    </form>
  );
}

export function AdminStatusFilterForm({
  initialStatus,
  statusLabels,
  statuses,
}: {
  initialStatus: string;
  statusLabels?: Record<string, string>;
  statuses: string[];
}) {
  const { applyFilter, isPending } = useFilterNavigation();
  const [status, setStatus] = useState(initialStatus);

  return (
    <form
      className="flex flex-wrap items-center gap-3 rounded-lg border p-4"
      onSubmit={(event) => {
        event.preventDefault();
        applyFilter({ status });
      }}
    >
      <select
        className="h-11 w-48 rounded-lg border border-input bg-card px-3 text-sm"
        name="status"
        onChange={(event) => setStatus(event.target.value)}
        value={status}
      >
        {statuses.map((item) => (
          <option key={item || "ALL"} value={item === "ALL" ? "" : item}>
            {item
              ? getLabel(statusLabels ?? {}, item, item)
              : "Tất cả trạng thái"}
          </option>
        ))}
      </select>
      <Button disabled={isPending} type="submit">
        {isPending ? "Đang lọc..." : "Lọc"}
      </Button>
    </form>
  );
}

export function AdminCustomerFilterForm({
  initialVip,
}: {
  initialVip: string;
}) {
  const { applyFilter, isPending } = useFilterNavigation();
  const [vip, setVip] = useState(initialVip);

  return (
    <form
      className="flex flex-wrap items-center gap-3 rounded-lg border p-4"
      onSubmit={(event) => {
        event.preventDefault();
        applyFilter({ vip });
      }}
    >
      <select
        className="h-11 w-48 rounded-lg border border-input bg-card px-3 text-sm"
        name="vip"
        onChange={(event) => setVip(event.target.value)}
        value={vip}
      >
        <option value="">Tất cả khách hàng</option>
        <option value="true">Chỉ VIP</option>
        <option value="false">Không VIP</option>
      </select>
      <Button disabled={isPending} type="submit">
        {isPending ? "Đang lọc..." : "Lọc"}
      </Button>
    </form>
  );
}

export function AdminOrderFilterForm({
  initialSearch = "",
  initialStatus,
  statusLabels,
  statuses,
}: {
  initialSearch?: string;
  initialStatus: string;
  statusLabels?: Record<string, string>;
  statuses: string[];
}) {
  const { applyFilter, isPending } = useFilterNavigation();
  const [search, setSearch] = useState(initialSearch);
  const [status, setStatus] = useState(initialStatus);

  return (
    <form
      className="grid gap-3 rounded-lg border p-4 md:grid-cols-[minmax(0,1fr)_220px_auto]"
      onSubmit={(event) => {
        event.preventDefault();
        applyFilter({ search, status });
      }}
    >
      <Input
        name="search"
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Tìm theo mã đơn, tên hoặc số điện thoại"
        value={search}
      />
      <select
        className="h-11 rounded-lg border border-input bg-card px-3 text-sm"
        name="status"
        onChange={(event) => setStatus(event.target.value)}
        value={status}
      >
        {statuses.map((item) => (
          <option key={item || "ALL"} value={item}>
            {item
              ? getLabel(statusLabels ?? {}, item, item)
              : "Tất cả trạng thái"}
          </option>
        ))}
      </select>
      <Button disabled={isPending} type="submit">
        {isPending ? "Đang lọc..." : "Lọc"}
      </Button>
    </form>
  );
}

export function AdminAttendanceFilterForm({
  initialStaffId,
  staff,
}: {
  initialStaffId: string;
  staff: Array<{ id: string; name: string }>;
}) {
  const { applyFilter, isPending } = useFilterNavigation();
  const [staffId, setStaffId] = useState(initialStaffId);

  return (
    <form
      className="flex flex-wrap items-center gap-3 rounded-lg border p-4"
      onSubmit={(event) => {
        event.preventDefault();
        applyFilter({ staffId });
      }}
    >
      <select
        className="h-11 w-64 rounded-lg border border-input bg-card px-3 text-sm"
        name="staffId"
        onChange={(event) => setStaffId(event.target.value)}
        value={staffId}
      >
        <option value="">Tất cả nhân viên</option>
        {staff.map((member) => (
          <option key={member.id} value={member.id}>
            {member.name}
          </option>
        ))}
      </select>
      <Button disabled={isPending} type="submit">
        {isPending ? "Đang lọc..." : "Lọc"}
      </Button>
    </form>
  );
}
