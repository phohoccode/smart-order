import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  createAddressAction,
  deleteAddressAction,
  setDefaultAddressAction,
  updateAddressAction,
} from "@/features/customers/actions";
import { getDeliveryZones, getMyAddresses } from "@/features/customers/api";
import { AddressForm } from "@/features/customers/address-form";

export default async function ProfileAddressesPage() {
  const [addresses, zones] = await Promise.all([
    getMyAddresses(),
    getDeliveryZones("true"),
  ]);

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader
        description="Add delivery addresses and choose one default address for checkout."
        title="Addresses"
      />
      <section className="space-y-3">
        <h2 className="text-base font-semibold">New address</h2>
        {zones.length ? (
          <AddressForm zones={zones} action={createAddressAction} />
        ) : (
          <div className="rounded-lg border p-6 text-sm text-muted-foreground">
            No active delivery zone is available.
          </div>
        )}
      </section>
      <section className="space-y-3">
        <h2 className="text-base font-semibold">Saved addresses</h2>
        <div className="space-y-3">
          {addresses.map((address) => (
            <div className="space-y-3 rounded-lg border p-4" key={address.id}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{address.receiverName}</span>
                    {address.isDefault ? (
                      <StatusBadge tone="success">Default</StatusBadge>
                    ) : null}
                  </div>
                  <div className="text-muted-foreground">{address.phone}</div>
                  <div className="text-muted-foreground">
                    {address.addressLine}
                  </div>
                  <div>
                    {address.deliveryZone.name} -{" "}
                    {Number(address.deliveryZone.deliveryFee).toLocaleString()}{" "}
                    VND
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <form action={setDefaultAddressAction.bind(null, address.id)}>
                    <Button
                      disabled={address.isDefault}
                      size="sm"
                      type="submit"
                      variant="outline"
                    >
                      Set default
                    </Button>
                  </form>
                  <form action={deleteAddressAction.bind(null, address.id)}>
                    <Button size="sm" type="submit" variant="outline">
                      Delete
                    </Button>
                  </form>
                </div>
              </div>
              <AddressForm
                address={address}
                zones={zones}
                action={updateAddressAction.bind(null, address.id)}
              />
            </div>
          ))}
          {!addresses.length ? (
            <div className="rounded-lg border p-8 text-center text-sm text-muted-foreground">
              No addresses found.
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
