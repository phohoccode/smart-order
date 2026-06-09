import { PageHeader } from "@/components/shared/page-header";
import { createPosOrderAction } from "@/features/pos/actions";
import { getPosProducts } from "@/features/pos/api";
import { PosScreen } from "@/features/pos/pos-screen";

export default async function StaffPosPage() {
  const { categories, products } = await getPosProducts();

  return (
    <div className="space-y-6">
      <PageHeader
        description="Create dine-in or pickup orders at the counter."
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
