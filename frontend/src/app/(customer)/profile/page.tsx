import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { updateMyProfileAction } from "@/features/customers/actions";
import { getMyProfile } from "@/features/customers/api";
import { CustomerProfileForm } from "@/features/customers/customer-profile-form";

export default async function ProfilePage() {
  const customer = await getMyProfile();
  const defaultAddress = customer.addresses.find(
    (address) => address.isDefault,
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader
        actions={
          <Link
            className={buttonVariants({ variant: "outline" })}
            href="/profile/addresses"
          >
            Manage addresses
          </Link>
        }
        description="Update your contact information and delivery preferences."
        title="Profile"
      />
      <div className="flex flex-wrap gap-2 text-sm">
        <StatusBadge tone={customer.isVip ? "warning" : "neutral"}>
          {customer.isVip ? "VIP" : "Standard"}
        </StatusBadge>
        <StatusBadge>{customer.status}</StatusBadge>
      </div>
      <CustomerProfileForm customer={customer} action={updateMyProfileAction} />
      <section className="rounded-lg border p-4 text-sm">
        <div className="font-medium">Default address</div>
        {defaultAddress ? (
          <div className="mt-2 space-y-1 text-muted-foreground">
            <div>
              {defaultAddress.receiverName} - {defaultAddress.phone}
            </div>
            <div>{defaultAddress.addressLine}</div>
            <div>
              {defaultAddress.deliveryZone.name} -{" "}
              {Number(defaultAddress.deliveryZone.deliveryFee).toLocaleString()}{" "}
              VND
            </div>
          </div>
        ) : (
          <div className="mt-2 text-muted-foreground">
            No default address selected.
          </div>
        )}
      </section>
    </div>
  );
}
