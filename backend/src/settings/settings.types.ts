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
  'defaultTransferContent'
>;

export const defaultSystemSettings: SystemSettings = {
  storeName: 'SmartOrder',
  storePhone: '',
  storeEmail: '',
  storeAddress: '',
  storeDescription: '',
  onlineOrderingEnabled: true,
  minimumOrderValue: 0,
  defaultPreparationMinutes: 20,
  customerCancelPendingEnabled: true,
  deliveryEnabled: true,
  defaultDeliveryFee: 0,
  freeDeliveryThreshold: 0,
  deliveryNote: '',
  cashPaymentEnabled: true,
  qrPaymentEnabled: true,
  payosPaymentEnabled: false,
  defaultTransferContent: 'SMARTORDER {orderCode}',
  manualQrBankCode: '',
  manualQrAccountNumber: '',
  manualQrAccountName: '',
  manualQrTemplate: 'compact2',
  primaryAccentColor: '#F97316',
  showStoreStatusBadge: true,
  storeStatus: 'OPEN',
  customerAnnouncement: '',
  aiRecommendationEnabled: true,
};
