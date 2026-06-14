type TransferContentValues = {
  amount: number | string;
  orderCode: string;
  providerRef?: string | null;
};

export function buildTransferContent(
  template: string | undefined,
  values: TransferContentValues,
) {
  const fallback = 'SMARTORDER {orderCode}';
  const content = (template?.trim() || fallback)
    .replaceAll('{orderCode}', values.orderCode)
    .replaceAll('{amount}', String(values.amount))
    .replaceAll('{providerRef}', values.providerRef ?? '');

  return content.replace(/\s+/g, ' ').trim().slice(0, 160);
}
