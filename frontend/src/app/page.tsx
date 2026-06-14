import Link from "next/link";
import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Clock3,
  CreditCard,
  Mail,
  MapPin,
  PackageCheck,
  Phone,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Store,
  Truck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PublicHeader } from "@/components/layouts/public-header";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { HomeDeliveryZones } from "@/features/customers/home-delivery-zones";
import { getPublicSettings } from "@/features/settings/api";
import {
  getStoreStatusLabel,
  getSystemDisplayName,
} from "@/features/settings/settings-ui";
import { getCategories } from "@/services/category.service";
import {
  getDeliveryZones,
  getPaginatedDeliveryZones,
} from "@/services/delivery-zone.service";
import { getProducts } from "@/services/product.service";
import type {
  Category,
  DeliveryZone,
  PaginatedDeliveryZone,
  Product,
} from "@/services/types";
import {
  absoluteUrl,
  buildMetadata,
  defaultSeoDescription,
  JsonLd,
  siteName,
  siteUrl,
} from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getPublicSettings().catch(() => null);
  const systemName = getSystemDisplayName(settings);
  const description =
    settings?.storeDescription?.trim() || defaultSeoDescription;

  return buildMetadata({
    absoluteTitle: true,
    canonical: "/",
    description,
    title: `${systemName} - Hệ thống bán hàng và đặt món trực tuyến`,
  });
}

const categoryIcons = [ShoppingBag, Store, PackageCheck, Sparkles];

const orderSteps = [
  {
    title: "Chọn món",
    description: "Duyệt danh mục và xem món phù hợp.",
    icon: ShoppingBag,
  },
  {
    title: "Thêm vào giỏ hàng",
    description: "Kiểm tra số lượng và ghi chú món.",
    icon: ShoppingCart,
  },
  {
    title: "Thanh toán QR",
    description: "Hoàn tất thanh toán nhanh bằng mã QR.",
    icon: CreditCard,
  },
  {
    title: "Theo dõi đơn hàng",
    description: "Cập nhật trạng thái xử lý và giao hàng.",
    icon: Clock3,
  },
];

function formatPrice(value: string) {
  return `${Number(value).toLocaleString("vi-VN")} VND`;
}

function resultValue<T>(result: PromiseSettledResult<T>, fallback: T) {
  return result.status === "fulfilled" ? result.value : fallback;
}

export default async function Home() {
  const [
    categoriesResult,
    productsResult,
    zonesPreviewResult,
    zonesAllResult,
    settingsResult,
  ] = await Promise.allSettled([
    getCategories(),
    getProducts({ page: "1", limit: "3", sort: "featured" }),
    getPaginatedDeliveryZones({ active: "true", limit: 8, page: 1 }),
    getDeliveryZones("true"),
    getPublicSettings(),
  ]);

  const categories = resultValue<Category[]>(categoriesResult, []);
  const products = resultValue(productsResult, {
    items: [],
    meta: { page: 1, limit: 3, total: 0, totalPages: 0 },
  }).items;
  const deliveryZonesPreview = resultValue<PaginatedDeliveryZone>(
    zonesPreviewResult,
    {
      items: [],
      limit: 8,
      page: 1,
      total: 0,
      totalPages: 0,
    },
  );
  const allDeliveryZones = resultValue<DeliveryZone[]>(zonesAllResult, []);
  const settings = resultValue(settingsResult, null);
  const systemName = getSystemDisplayName(settings);
  const storeDescription =
    settings?.storeDescription?.trim() ||
    "Khách hàng có thể xem sản phẩm, nhận tư vấn món ăn bằng AI, thanh toán QR và theo dõi đơn hàng trong một luồng thống nhất.";
  const aiEnabled = settings?.aiRecommendationEnabled ?? true;
  const announcement = settings?.customerAnnouncement?.trim();
  const storePaused = settings?.storeStatus && settings.storeStatus !== "OPEN";
  const showStoreStatusBadge = settings?.showStoreStatusBadge ?? true;
  const storeContacts = [
    settings?.storePhone?.trim()
      ? {
          href: `tel:${settings.storePhone.trim()}`,
          icon: Phone,
          label: settings.storePhone.trim(),
        }
      : null,
    settings?.storeEmail?.trim()
      ? {
          href: `mailto:${settings.storeEmail.trim()}`,
          icon: Mail,
          label: settings.storeEmail.trim(),
        }
      : null,
    settings?.storeAddress?.trim()
      ? { href: null, icon: MapPin, label: settings.storeAddress.trim() }
      : null,
  ].filter(Boolean) as Array<{
    href: string | null;
    icon: LucideIcon;
    label: string;
  }>;

  const hasApiError = [
    categoriesResult,
    productsResult,
    zonesPreviewResult,
    settingsResult,
  ].some((result) => result.status === "rejected");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PublicHeader systemName={systemName} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: systemName || siteName,
          url: siteUrl,
          potentialAction: {
            "@type": "SearchAction",
            target: `${absoluteUrl("/products")}?search={search_term_string}`,
            "query-input": "required name=search_term_string",
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: systemName || siteName,
          url: siteUrl,
          description: storeDescription || defaultSeoDescription,
          image: absoluteUrl("/logo.png"),
          address: settings?.storeAddress || undefined,
          email: settings?.storeEmail || undefined,
          telephone: settings?.storePhone || undefined,
          servesCuisine: "Vietnamese",
        }}
      />

      <main>
        <section className="border-b bg-[linear-gradient(180deg,var(--accent)_0%,var(--background)_72%)]">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-16">
            <div className="space-y-6">
              <Badge variant="secondary">
                <Sparkles className="size-3" />
                Đặt món nhanh cho mọi bữa ăn
              </Badge>
              <div className="space-y-4">
                <h1 className="max-w-3xl text-4xl font-semibold tracking-normal text-foreground sm:text-5xl">
                  Hệ thống bán hàng và đặt món trực tuyến cho {systemName}
                </h1>
                <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                  {storeDescription}
                </p>
              </div>
              {showStoreStatusBadge && settings?.storeStatus ? (
                <Badge variant={storePaused ? "outline" : "secondary"}>
                  <Store className="size-3" />
                  {getStoreStatusLabel(settings.storeStatus)}
                </Badge>
              ) : null}
              {storeContacts.length ? (
                <div className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                  {storeContacts.map((contact) => {
                    const Icon = contact.icon;

                    return (
                      <div className="flex items-center gap-2" key={contact.label}>
                        <Icon className="size-4 text-primary" />
                        <span className="truncate">{contact.label}</span>
                      </div>
                    );
                  })}
                </div>
              ) : null}
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  className={buttonVariants({ size: "lg" })}
                  href="/products"
                >
                  <ShoppingBag className="size-4" />
                  Xem sản phẩm
                </Link>
                {aiEnabled ? (
                  <Link
                    className={buttonVariants({
                      size: "lg",
                      variant: "outline",
                    })}
                    href="/ai"
                  >
                    <Bot className="size-4" />
                    AI tư vấn chọn món
                  </Link>
                ) : null}
              </div>
              {announcement ? (
                <div className="rounded-lg border border-primary/20 bg-accent p-3 text-sm text-accent-foreground">
                  {announcement}
                </div>
              ) : null}
              {showStoreStatusBadge && storePaused ? (
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                  Cửa hàng hiện đang tạm ngừng nhận đơn.
                </div>
              ) : null}
              {hasApiError ? (
                <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                  Máy chủ đang gặp sự cố khi lấy dữ liệu. Một số thông tin có
                  thể không hiển thị đầy đủ. Vui lòng thử lại sau.
                </div>
              ) : null}
            </div>

            <div className="rounded-xl border bg-card p-4 text-card-foreground shadow-xl shadow-orange-950/10 ring-1 ring-primary/10">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-medium">Sản phẩm nổi bật</div>
                  </div>
                  <Badge variant="outline">Live</Badge>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    [String(categories.length), "Danh mục"],
                    [String(products.length), "Món nổi bật"],
                    [String(deliveryZonesPreview.total), "Khu giao hàng"],
                  ].map(([value, label]) => (
                    <div
                      className="rounded-lg border bg-card p-3 shadow-sm shadow-stone-950/5"
                      key={label}
                    >
                      <div className="text-2xl font-semibold">{value}</div>
                      <div className="text-xs text-muted-foreground">
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
                <Separator />
                <div className="space-y-3">
                  {products.slice(0, 2).map((product) => (
                    <div
                      className="flex items-center justify-between gap-4 rounded-lg border bg-card p-3 shadow-sm shadow-stone-950/5"
                      key={product.id}
                    >
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium">
                          {product.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {product.category.name}
                        </div>
                      </div>
                      <div className="text-sm font-medium">
                        {formatPrice(product.price)}
                      </div>
                    </div>
                  ))}
                  {!products.length ? (
                    <EmptyApiBlock text="Không có sản phẩm nào." />
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6"
          id="categories"
        >
          <SectionHeader description="" title="Danh mục nổi bật" />
          {categories.length ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {categories.slice(0, 4).map((category, index) => {
                const Icon = categoryIcons[index % categoryIcons.length];

                return (
                  <Card key={category.id}>
                    <CardHeader>
                      <div className="flex size-10 items-center justify-center rounded-lg bg-accent">
                        <Icon className="size-5 text-primary" />
                      </div>
                      <CardTitle>{category.name}</CardTitle>
                      <CardDescription>
                        {category.description ?? "Danh mục đang mở bán"}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>
          ) : (
            <EmptyApiBlock text="Không có danh mục nào." />
          )}
        </section>

        <section className="border-y bg-muted/60" id="products">
          <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6">
            <SectionHeader description="" title="Sản phẩm nổi bật" />
            {products.length ? (
              <div className="grid gap-4 md:grid-cols-3">
                {products.map((product: Product) => (
                  <Card key={product.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between gap-3">
                        <Badge variant="secondary">
                          {product.category.name}
                        </Badge>
                        <span className="text-sm font-semibold">
                          {formatPrice(product.price)}
                        </span>
                      </div>
                      <CardTitle>{product.name}</CardTitle>
                      <CardDescription>
                        {product.description ?? "Chưa có mô tả."}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Link
                        className={buttonVariants({
                          className: "w-full",
                          variant: "outline",
                        })}
                        href={`/products/${product.slug}`}
                      >
                        Xem sản phẩm
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <EmptyApiBlock text="Không có sản phẩm nào." />
            )}
          </div>
        </section>

        <section
          className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6"
          id="process"
        >
          <SectionHeader
            description="Luồng đặt hàng rõ ràng từ lúc chọn món đến khi nhận hàng."
            title="Quy trình đặt hàng"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {orderSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <Card key={step.title}>
                  <CardHeader>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex size-10 items-center justify-center rounded-lg bg-accent">
                        <Icon className="size-5 text-primary" />
                      </div>
                      <Badge variant="outline">0{index + 1}</Badge>
                    </div>
                    <CardTitle>{step.title}</CardTitle>
                    <CardDescription>{step.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="border-t bg-card" id="delivery">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeader
              description="Danh sách khu vực giao hàng đang hoạt động"
              title="Khu vực giao hàng"
            />
            <HomeDeliveryZones
              allZones={allDeliveryZones}
              previewZones={deliveryZonesPreview.items}
              total={deliveryZonesPreview.total}
            />
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 py-6 text-sm text-muted-foreground sm:px-6 lg:grid-cols-[1.1fr_1.4fr_auto] lg:items-start">
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-medium text-foreground">
              <Truck className="size-4" />
              {systemName}
            </div>
            {settings?.storeDescription?.trim() ? (
              <p className="max-w-md leading-6">{settings.storeDescription}</p>
            ) : null}
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {storeContacts.map((contact) => {
              const Icon = contact.icon;
              const content = (
                <>
                  <Icon className="size-4 shrink-0 text-primary" />
                  <span className="min-w-0 truncate">{contact.label}</span>
                </>
              );

              return contact.href ? (
                <Link
                  className="flex items-center gap-2 hover:text-primary"
                  href={contact.href}
                  key={contact.label}
                >
                  {content}
                </Link>
              ) : (
                <div className="flex items-center gap-2" key={contact.label}>
                  {content}
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link className="hover:text-primary" href="/products">
              Xem sản phẩm
            </Link>
            <Link className="hover:text-primary" href="/cart">
              Giỏ hàng
            </Link>
            <Link className="hover:text-primary" href="/login">
              Đăng nhập
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SectionHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="space-y-1">
      <h2 className="text-2xl font-semibold tracking-normal text-foreground">
        {title}
      </h2>
      <p className="max-w-3xl text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

function EmptyApiBlock({ text }: { text: string }) {
  return (
    <div className="rounded-lg border border-dashed bg-card p-6 text-center text-sm text-muted-foreground">
      {text}
    </div>
  );
}


