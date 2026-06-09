import Link from 'next/link';
import {
  Bot,
  CheckCircle2,
  Clock3,
  CreditCard,
  MapPin,
  PackageCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Store,
  Truck,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

const featuredCategories = [
  { name: 'Món chính', count: '24 món', icon: ShoppingBag },
  { name: 'Đồ uống', count: '18 món', icon: Store },
  { name: 'Combo tiết kiệm', count: '9 combo', icon: PackageCheck },
  { name: 'Món mới', count: '12 gợi ý', icon: Sparkles },
];

const featuredProducts = [
  {
    name: 'Cơm gà sốt tiêu',
    description: 'Suất cơm nóng với gà áp chảo, rau ăn kèm và nước sốt đậm vị.',
    price: '59.000đ',
    tag: 'Bán chạy',
  },
  {
    name: 'Bún bò đặc biệt',
    description: 'Nước dùng thơm, topping đầy đủ, phù hợp cho bữa trưa nhanh.',
    price: '65.000đ',
    tag: 'Đề xuất',
  },
  {
    name: 'Trà đào cam sả',
    description: 'Đồ uống mát, vị trái cây cân bằng, dùng kèm mọi combo.',
    price: '32.000đ',
    tag: 'Phổ biến',
  },
];

const orderSteps = [
  { title: 'Chọn món', description: 'Duyệt danh mục và xem món phù hợp.', icon: ShoppingBag },
  { title: 'Thêm vào giỏ hàng', description: 'Kiểm tra số lượng và ghi chú món.', icon: ShoppingCart },
  { title: 'Thanh toán QR', description: 'Hoàn tất thanh toán nhanh bằng mã QR.', icon: CreditCard },
  { title: 'Theo dõi đơn hàng', description: 'Cập nhật trạng thái xử lý và giao hàng.', icon: Clock3 },
];

const deliveryZones = [
  'Quận 1',
  'Quận 3',
  'Quận Bình Thạnh',
  'Thành phố Thủ Đức',
  'Quận Phú Nhuận',
  'Quận Tân Bình',
];

const navItems = [
  { label: 'Danh mục', href: '#categories' },
  { label: 'Sản phẩm', href: '#products' },
  { label: 'Quy trình', href: '#process' },
  { label: 'Giao hàng', href: '#delivery' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link className="flex items-center gap-2 text-lg font-semibold" href="/">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ShoppingBag className="size-4" />
            </span>
            SmartOrder
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Link
                className="flex h-9 items-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link className={buttonVariants({ variant: 'ghost' })} href="/login">
              Đăng nhập
            </Link>
            <Link className={cn(buttonVariants(), 'hidden sm:inline-flex')} href="/products">
              Xem món
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="border-b">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-16">
            <div className="space-y-6">
              <Badge variant="secondary">
                <Sparkles className="size-3" />
                Đặt món nhanh cho mọi bữa ăn
              </Badge>
              <div className="space-y-4">
                <h1 className="max-w-3xl text-4xl font-semibold tracking-normal text-foreground sm:text-5xl">
                  Hệ thống bán hàng và đặt món trực tuyến cho SmartOrder
                </h1>
                <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                  Khách hàng có thể xem sản phẩm, nhận tư vấn món ăn bằng AI, thanh toán QR và theo dõi đơn hàng trong một luồng thống nhất.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link className={buttonVariants({ size: 'lg' })} href="/products">
                  <ShoppingBag className="size-4" />
                  Xem sản phẩm
                </Link>
                <Link className={buttonVariants({ size: 'lg', variant: 'outline' })} href="/ai">
                  <Bot className="size-4" />
                  AI tư vấn chọn món
                </Link>
              </div>
            </div>

            <div className="rounded-xl border bg-card p-4 text-card-foreground ring-1 ring-foreground/5">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-medium">Đơn hàng hôm nay</div>
                    <div className="text-xs text-muted-foreground">Theo dõi xử lý theo thời gian thực</div>
                  </div>
                  <Badge variant="outline">Live</Badge>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    ['128', 'Đơn mới'],
                    ['42', 'Đang giao'],
                    ['96%', 'Đúng hẹn'],
                  ].map(([value, label]) => (
                    <div className="rounded-lg border bg-background p-3" key={label}>
                      <div className="text-2xl font-semibold">{value}</div>
                      <div className="text-xs text-muted-foreground">{label}</div>
                    </div>
                  ))}
                </div>
                <Separator />
                <div className="space-y-3">
                  {featuredProducts.slice(0, 2).map((product) => (
                    <div className="flex items-center justify-between gap-4 rounded-lg border bg-background p-3" key={product.name}>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium">{product.name}</div>
                        <div className="text-xs text-muted-foreground">{product.tag}</div>
                      </div>
                      <div className="text-sm font-medium">{product.price}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6" id="categories">
          <SectionHeader
            description="Các nhóm sản phẩm được sắp xếp để khách hàng tìm món nhanh hơn."
            title="Danh mục nổi bật"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCategories.map((category) => {
              const Icon = category.icon;

              return (
                <Card key={category.name}>
                  <CardHeader>
                    <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                      <Icon className="size-5 text-muted-foreground" />
                    </div>
                    <CardTitle>{category.name}</CardTitle>
                    <CardDescription>{category.count}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="border-y bg-muted/30" id="products">
          <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6">
            <SectionHeader
              description="Mock data tạm cho các sản phẩm khách hàng thường chọn."
              title="Sản phẩm nổi bật"
            />
            <div className="grid gap-4 md:grid-cols-3">
              {featuredProducts.map((product) => (
                <Card key={product.name}>
                  <CardHeader>
                    <div className="flex items-center justify-between gap-3">
                      <Badge variant="secondary">{product.tag}</Badge>
                      <span className="text-sm font-semibold">{product.price}</span>
                    </div>
                    <CardTitle>{product.name}</CardTitle>
                    <CardDescription>{product.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link className={buttonVariants({ className: 'w-full', variant: 'outline' })} href="/products">
                      Xem sản phẩm
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6" id="process">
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
                      <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                        <Icon className="size-5 text-muted-foreground" />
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

        <section className="border-t" id="delivery">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeader
              description="Khu vực giao hàng tạm thời cho landing page, có thể nối API sau."
              title="Khu vực giao hàng"
            />
            <Card>
              <CardContent className="grid gap-3 sm:grid-cols-2">
                {deliveryZones.map((zone) => (
                  <div className="flex items-center gap-3 rounded-lg border bg-background p-3" key={zone}>
                    <MapPin className="size-4 text-muted-foreground" />
                    <span className="text-sm font-medium">{zone}</span>
                    <CheckCircle2 className="ml-auto size-4 text-muted-foreground" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-2 font-medium text-foreground">
            <Truck className="size-4" />
            SmartOrder
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link className="hover:text-foreground" href="/products">Xem sản phẩm</Link>
            <Link className="hover:text-foreground" href="/cart">Giỏ hàng</Link>
            <Link className="hover:text-foreground" href="/login">Đăng nhập</Link>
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
      <h2 className="text-2xl font-semibold tracking-normal text-foreground">{title}</h2>
      <p className="max-w-3xl text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
