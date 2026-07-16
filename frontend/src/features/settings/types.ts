export type StoreStatus = 'OPEN' | 'PAUSED';

export type SystemSettings = {
  storeName: string;
  storePhone: string;
  storeEmail: string;
  storeAddress: string;
  storeDescription: string;
  onlineOrderingEnabled: boolean;
  minimumOrderValue: number;
  defaultPreparationMinutes: number;
  customerCancelPendingEnabled: boolean;
  deliveryEnabled: boolean;
  defaultDeliveryFee: number;
  freeDeliveryThreshold: number;
  deliveryNote: string;
  cashPaymentEnabled: boolean;
  qrPaymentEnabled: boolean;
  payosPaymentEnabled: boolean;
  defaultTransferContent: string;
  manualQrBankCode: string;
  manualQrAccountNumber: string;
  manualQrAccountName: string;
  manualQrTemplate: string;
  primaryAccentColor: string;
  showStoreStatusBadge: boolean;
  storeStatus: StoreStatus;
  customerAnnouncement: string;
  aiRecommendationEnabled: boolean;
};

export type PublicSystemSettings = Omit<
  SystemSettings,
  "defaultTransferContent"
>;
