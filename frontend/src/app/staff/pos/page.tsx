import { PageHeader } from "@/components/shared/page-header";
import { createPosOrderAction } from "@/features/pos/actions";
import { getPosProduct } from "@/features/pos/api";
import { PosScreen } from "@/features/pos/pos-screen";

export default async function StaffPosPage() {
  const { categories, products } = await getPosProduct();

  return (
    <div className="space-y-6">
      <PageHeader
        description="Tạo đơn dùng tại chỗ hoặc mang đi tại quầy."
        title="POS"
      />
      <PosScreen
        categories={categories}
        products={products}
        action={createPosOrderAction}
      />
    </div>
  );
}

