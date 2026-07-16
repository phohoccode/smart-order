"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Banknote,
  Bot,
  Building2,
  CreditCard,
  Loader2,
  Mail,
  MapPin,
  Megaphone,
  Palette,
  Phone,
  ReceiptText,
  Save,
  Settings,
  ShoppingBag,
  Store,
  Truck,
} from "lucide-react";
import { useSession } from "next-auth/react";
import { Resolver, useForm, useWatch } from "react-hook-form";
import { getErrorMessage, getErrorStatus, notifyAuthExpiredIfNeeded } from "@/lib/api-error";
import { appToast } from "@/lib/toast";
import { z } from "zod";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { updateSettings } from "./api";
import type { SystemSettings } from "./types";

const settingsSchema = z.object({
  storeName: z.string().trim().min(1, "Tên cửa hàng không được để trống."),
  storePhone: z.string().max(30, "Số điện thoại quá dài."),
  storeEmail: z
    .string()
    .trim()
    .email("Email không đúng định dạng.")
    .or(z.literal("")),
  storeAddress: z.string().max(255, "Địa chỉ quá dài."),
  storeDescription: z.string().max(500, "Mô tả quá dài."),
  onlineOrderingEnabled: z.boolean(),
  minimumOrderValue: z.coerce
    .number()
    .min(0, "Giá trị đơn hàng tối thiểu không được âm."),
  defaultPreparationMinutes: z.coerce
    .number()
    .int("Thời gian chuẩn bị phải là số nguyên.")
    .min(0, "Thời gian chuẩn bị phải lớn hơn hoặc bằng 0."),
  customerCancelPendingEnabled: z.boolean(),
  deliveryEnabled: z.boolean(),
  defaultDeliveryFee: z.coerce.number().min(0, "Phí giao hàng không được âm."),
  freeDeliveryThreshold: z.coerce
    .number()
    .min(0, "Mốc miễn phí giao hàng không được âm."),
  deliveryNote: z.string().max(500, "Ghi chú giao hàng quá dài."),
  cashPaymentEnabled: z.boolean(),
  qrPaymentEnabled: z.boolean(),
  payosPaymentEnabled: z.boolean(),
  manualQrBankCode: z.string().trim().max(20, "Mã ngân hàng quá dài."),
  manualQrAccountNumber: z
    .string()
    .trim()
    .max(40, "Số tài khoản quá dài."),
  manualQrAccountName: z.string().trim().max(120, "Tên tài khoản quá dài."),
  manualQrTemplate: z.string().trim().max(40, "Mẫu QR quá dài."),
  defaultTransferContent: z.string().max(160, "Nội dung chuyển khoản quá dài."),
  primaryAccentColor: z.string().max(20, "Mã màu quá dài."),
  showStoreStatusBadge: z.boolean(),
  storeStatus: z.enum(["OPEN", "PAUSED"]),
  customerAnnouncement: z.string().max(300, "Thông báo quá dài."),
  aiRecommendationEnabled: z.boolean(),
});

const defaultValues: SystemSettings = {
  storeName: "SmartOrder",
  storePhone: "",
  storeEmail: "",
  storeAddress: "",
  storeDescription: "",
  onlineOrderingEnabled: true,
  minimumOrderValue: 0,
  defaultPreparationMinutes: 20,
  customerCancelPendingEnabled: true,
  deliveryEnabled: true,
  defaultDeliveryFee: 0,
  freeDeliveryThreshold: 0,
  deliveryNote: "",
  cashPaymentEnabled: true,
  qrPaymentEnabled: true,
  payosPaymentEnabled: false,
  manualQrBankCode: "",
  manualQrAccountNumber: "",
  manualQrAccountName: "",
  manualQrTemplate: "compact2",
  defaultTransferContent: "SMARTORDER {orderCode}",
  primaryAccentColor: "#F97316",
  showStoreStatusBadge: true,
  storeStatus: "OPEN",
  customerAnnouncement: "",
  aiRecommendationEnabled: true,
};

type FieldName = keyof SystemSettings;

function fieldError(
  errors: ReturnType<typeof useForm<SystemSettings>>["formState"]["errors"],
  name: FieldName,
) {
  const error = errors[name];
  return error?.message ? (
    <p className="text-xs text-destructive">{String(error.message)}</p>
  ) : null;
}

function FieldLabel({
  children,
  htmlFor,
  icon: Icon,
}: {
  children: React.ReactNode;
  htmlFor?: string;
  icon?: typeof Building2;
}) {
  return (
    <label
      className="flex items-center gap-2 text-sm font-medium text-foreground"
      htmlFor={htmlFor}
    >
      {Icon ? <Icon className="size-4 text-muted-foreground" /> : null}
      {children}
    </label>
  );
}

function ToggleField({
  checked,
  description,
  icon: Icon,
  label,
  onChange,
}: {
  checked: boolean;
  description?: string;
  icon?: typeof Building2;
  label: string;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div
      className={cn(
        "flex min-h-24 items-center justify-between gap-4 rounded-xl border bg-card p-4 shadow-sm shadow-stone-950/5 transition-colors hover:border-primary/30 hover:bg-accent/20",
        checked && "border-primary/30 bg-accent/30",
      )}
    >
      <div className="flex min-w-0 items-start gap-3">
        {Icon ? (
          <span
            className={cn(
              "mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground",
              checked && "bg-primary/10 text-primary",
            )}
          >
            <Icon className="size-4" />
          </span>
        ) : null}
        <div className="space-y-1">
          <div className="text-sm font-semibold">{label}</div>
          {description ? (
            <div className="text-xs leading-relaxed text-muted-foreground">
              {description}
            </div>
          ) : null}
        </div>
      </div>
      <button
        aria-checked={checked}
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary/20",
          checked ? "border-primary bg-primary" : "border-border bg-muted",
        )}
        onClick={() => onChange(!checked)}
        role="switch"
        type="button"
      >
        <span
          className={cn(
            "absolute left-0.5 top-1/2 size-5 -translate-y-1/2 rounded-full bg-white shadow-sm transition-transform",
            checked ? "translate-x-5" : "translate-x-0",
          )}
        />
      </button>
    </div>
  );
}

function SaveButton({
  disabled,
  isSaving,
}: {
  disabled: boolean;
  isSaving: boolean;
}) {
  return (
    <Button
      className="h-12 min-h-12 w-full justify-center md:h-11 md:min-h-0 md:w-auto"
      disabled={disabled}
      type="submit"
    >
      {isSaving ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <Save className="size-4" />
      )}
      {isSaving ? "Đang lưu..." : "Lưu thay đổi"}
    </Button>
  );
}

export function SettingsForm({
  initialError,
  initialSettings,
}: {
  initialError?: string | null;
  initialSettings?: SystemSettings;
}) {
  const { data: session, status } = useSession();
  const [isSaving, setIsSaving] = useState(false);
  const form = useForm<SystemSettings>({
    resolver: zodResolver(settingsSchema) as Resolver<SystemSettings>,
    defaultValues: initialSettings ?? defaultValues,
  });
  const watched = {
    ...defaultValues,
    ...useWatch({ control: form.control }),
  } as SystemSettings;

  const token = session?.accessToken;
  const errors = form.formState.errors;

  function setToggle(name: FieldName, checked: boolean) {
    form.setValue(name, checked as never, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
  }

  async function onSubmit(values: SystemSettings) {
    if (!token) {
      appToast.error("Bạn cần đăng nhập bằng tài khoản quản trị.");
      return;
    }

    setIsSaving(true);
    try {
      const saved = await updateSettings(token, values);
      form.reset({ ...defaultValues, ...saved });
      appToast.success("Lưu cài đặt thành công.");
    } catch (error) {
      const message = getErrorMessage(error);
      if (!notifyAuthExpiredIfNeeded(getErrorStatus(error), message)) {
        appToast.error(message || "Lưu cài đặt thất bại.");
      }
    } finally {
      setIsSaving(false);
    }
  }

  const authError =
    status !== "loading" && !token
      ? "Bạn cần đăng nhập bằng tài khoản quản trị để xem cài đặt."
      : null;
  const loadError = initialError ?? authError;

  if (loadError) {
    return (
      <Alert variant="destructive">
        <Settings className="size-4" />
        <AlertTitle>Không thể tải cài đặt</AlertTitle>
        <AlertDescription>{loadError}</AlertDescription>
      </Alert>
    );
  }

  return (
    <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
      <Tabs className="gap-4" defaultValue="store">
        <div className="overflow-x-auto rounded-xl border bg-card p-1.5 shadow-sm shadow-stone-950/5">
          <TabsList
            className="flex h-auto w-max min-w-full gap-1 bg-transparent p-0"
            variant="line"
          >
            <TabsTrigger
              className="h-10 min-w-36 flex-1 rounded-lg px-4 data-active:bg-accent data-active:text-primary data-active:shadow-none after:hidden"
              value="store"
            >
              <Store className="size-4" />
              Cửa hàng
            </TabsTrigger>
            <TabsTrigger
              className="h-10 min-w-36 flex-1 rounded-lg px-4 data-active:bg-accent data-active:text-primary data-active:shadow-none after:hidden"
              value="orders"
            >
              <ShoppingBag className="size-4" />
              Đơn hàng
            </TabsTrigger>
            <TabsTrigger
              className="h-10 min-w-36 flex-1 rounded-lg px-4 data-active:bg-accent data-active:text-primary data-active:shadow-none after:hidden"
              value="delivery"
            >
              <Truck className="size-4" />
              Giao hàng
            </TabsTrigger>
            <TabsTrigger
              className="h-10 min-w-36 flex-1 rounded-lg px-4 data-active:bg-accent data-active:text-primary data-active:shadow-none after:hidden"
              value="payments"
            >
              <CreditCard className="size-4" />
              Thanh toán
            </TabsTrigger>
            <TabsTrigger
              className="h-10 min-w-36 flex-1 rounded-lg px-4 data-active:bg-accent data-active:text-primary data-active:shadow-none after:hidden"
              value="appearance"
            >
              <Palette className="size-4" />
              Giao diện
            </TabsTrigger>
            <TabsTrigger
              className="h-10 min-w-36 flex-1 rounded-lg px-4 data-active:bg-accent data-active:text-primary data-active:shadow-none after:hidden"
              value="system"
            >
              <Settings className="size-4" />
              Hệ thống
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="store">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="size-5 text-primary" />
                Thông tin cửa hàng
              </CardTitle>
              <CardDescription>
                Cập nhật thông tin liên hệ và mô tả hiển thị cho khách hàng.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-5 lg:grid-cols-2">
              <div className="space-y-2">
                <FieldLabel htmlFor="storeName" icon={Building2}>
                  Tên cửa hàng
                </FieldLabel>
                <Input
                  id="storeName"
                  placeholder="Nhập tên cửa hàng"
                  {...form.register("storeName")}
                />
                {fieldError(errors, "storeName")}
              </div>
              <div className="space-y-2">
                <FieldLabel htmlFor="storePhone" icon={Phone}>
                  Số điện thoại
                </FieldLabel>
                <Input
                  id="storePhone"
                  placeholder="Nhập số điện thoại liên hệ"
                  {...form.register("storePhone")}
                />
                {fieldError(errors, "storePhone")}
              </div>
              <div className="space-y-2">
                <FieldLabel htmlFor="storeEmail" icon={Mail}>
                  Email liên hệ
                </FieldLabel>
                <Input
                  id="storeEmail"
                  placeholder="Nhập email liên hệ"
                  {...form.register("storeEmail")}
                />
                {fieldError(errors, "storeEmail")}
              </div>
              <div className="space-y-2">
                <FieldLabel htmlFor="storeAddress" icon={MapPin}>
                  Địa chỉ cửa hàng
                </FieldLabel>
                <Input
                  id="storeAddress"
                  placeholder="Nhập địa chỉ cửa hàng"
                  {...form.register("storeAddress")}
                />
                {fieldError(errors, "storeAddress")}
              </div>
              <div className="space-y-2 lg:col-span-2">
                <FieldLabel htmlFor="storeDescription" icon={Megaphone}>
                  Mô tả ngắn
                </FieldLabel>
                <Textarea
                  className="min-h-28"
                  id="storeDescription"
                  placeholder="Nhập mô tả ngắn về cửa hàng"
                  {...form.register("storeDescription")}
                />
                {fieldError(errors, "storeDescription")}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingBag className="size-5 text-primary" />
                Cài đặt đơn hàng
              </CardTitle>
              <CardDescription>
                Kiểm soát quy tắc nhận đơn và chuẩn bị đơn hàng.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-5 lg:grid-cols-2">
              <ToggleField
                checked={watched.onlineOrderingEnabled}
                description="Tắt tuỳ chọn này khi cửa hàng không muốn nhận đơn online."
                icon={ShoppingBag}
                label="Cho phép đặt hàng online"
                onChange={(checked) =>
                  setToggle("onlineOrderingEnabled", checked)
                }
              />
              <ToggleField
                checked={watched.customerCancelPendingEnabled}
                description="Khách có thể huỷ đơn khi đơn vẫn đang chờ xác nhận."
                icon={ReceiptText}
                label="Cho phép khách huỷ đơn chờ xác nhận"
                onChange={(checked) =>
                  setToggle("customerCancelPendingEnabled", checked)
                }
              />
              <div className="space-y-2">
                <FieldLabel htmlFor="minimumOrderValue" icon={ReceiptText}>
                  Giá trị đơn hàng tối thiểu
                </FieldLabel>
                <Input
                  id="minimumOrderValue"
                  min="0"
                  step="1000"
                  type="number"
                  {...form.register("minimumOrderValue", {
                    valueAsNumber: true,
                  })}
                />
                {fieldError(errors, "minimumOrderValue")}
              </div>
              <div className="space-y-2">
                <FieldLabel
                  htmlFor="defaultPreparationMinutes"
                  icon={ReceiptText}
                >
                  Thời gian chuẩn bị mặc định
                </FieldLabel>
                <Input
                  id="defaultPreparationMinutes"
                  min="0"
                  step="1"
                  type="number"
                  {...form.register("defaultPreparationMinutes", {
                    valueAsNumber: true,
                  })}
                />
                {fieldError(errors, "defaultPreparationMinutes")}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="delivery">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="size-5 text-primary" />
                Cài đặt giao hàng
              </CardTitle>
              <CardDescription>
                Cấu hình phí giao hàng, miễn phí giao hàng và ghi chú vận
                chuyển.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-5 lg:grid-cols-2">
              <div className="lg:col-span-2">
                <ToggleField
                  checked={watched.deliveryEnabled}
                  description="Cho phép khách chọn hình thức giao hàng."
                  icon={Truck}
                  label="Bật giao hàng"
                  onChange={(checked) => setToggle("deliveryEnabled", checked)}
                />
              </div>
              <div className="space-y-2">
                <FieldLabel htmlFor="defaultDeliveryFee" icon={Truck}>
                  Phí giao hàng mặc định
                </FieldLabel>
                <Input
                  id="defaultDeliveryFee"
                  min="0"
                  step="1000"
                  type="number"
                  {...form.register("defaultDeliveryFee", {
                    valueAsNumber: true,
                  })}
                />
                {fieldError(errors, "defaultDeliveryFee")}
              </div>
              <div className="space-y-2">
                <FieldLabel htmlFor="freeDeliveryThreshold" icon={Truck}>
                  Miễn phí giao hàng từ
                </FieldLabel>
                <Input
                  id="freeDeliveryThreshold"
                  min="0"
                  step="1000"
                  type="number"
                  {...form.register("freeDeliveryThreshold", {
                    valueAsNumber: true,
                  })}
                />
                {fieldError(errors, "freeDeliveryThreshold")}
              </div>
              <div className="space-y-2 lg:col-span-2">
                <FieldLabel htmlFor="deliveryNote" icon={Megaphone}>
                  Ghi chú giao hàng
                </FieldLabel>
                <Textarea
                  className="min-h-28"
                  id="deliveryNote"
                  placeholder="Nhập ghi chú giao hàng cho khách hàng"
                  {...form.register("deliveryNote")}
                />
                {fieldError(errors, "deliveryNote")}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="size-5 text-primary" />
                Cài đặt thanh toán
              </CardTitle>
              <CardDescription>
                Cấu hình từng phương thức thanh toán riêng biệt: tiền mặt, QR thủ công và PayOS tự động.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-5 lg:grid-cols-2">
                <ToggleField
                  checked={watched.cashPaymentEnabled}
                  description="Nhân viên xác nhận tiền mặt khi giao hàng hoặc tại quầy."
                  icon={Banknote}
                  label="Tiền mặt"
                  onChange={(checked) => setToggle("cashPaymentEnabled", checked)}
                />
                <ToggleField
                  checked={watched.payosPaymentEnabled}
                  description="PayOS tạo checkoutUrl, QR chính thức và tự động cập nhật qua webhook."
                  icon={CreditCard}
                  label="PayOS tự động"
                  onChange={(checked) =>
                    setToggle("payosPaymentEnabled", checked)
                  }
                />
              </div>

              <div className="space-y-4 rounded-xl border p-4">
                <ToggleField
                  checked={watched.qrPaymentEnabled}
                  description="Khách chuyển khoản thủ công bằng QR ngân hàng, nhân viên đối soát và xác nhận."
                  icon={CreditCard}
                  label="Chuyển khoản QR thủ công"
                  onChange={(checked) => setToggle("qrPaymentEnabled", checked)}
                />
                <div className="grid gap-5 lg:grid-cols-2">
                  <div className="space-y-2">
                    <FieldLabel htmlFor="manualQrBankCode" icon={Banknote}>
                      Mã ngân hàng
                    </FieldLabel>
                    <Input
                      id="manualQrBankCode"
                      placeholder="Ví dụ: MB, VCB, BIDV"
                      {...form.register("manualQrBankCode")}
                    />
                    {fieldError(errors, "manualQrBankCode")}
                  </div>
                  <div className="space-y-2">
                    <FieldLabel htmlFor="manualQrAccountNumber" icon={Banknote}>
                      Số tài khoản
                    </FieldLabel>
                    <Input
                      id="manualQrAccountNumber"
                      placeholder="Nhập số tài khoản nhận tiền"
                      {...form.register("manualQrAccountNumber")}
                    />
                    {fieldError(errors, "manualQrAccountNumber")}
                  </div>
                  <div className="space-y-2">
                    <FieldLabel htmlFor="manualQrAccountName" icon={Banknote}>
                      Tên tài khoản
                    </FieldLabel>
                    <Input
                      id="manualQrAccountName"
                      placeholder="Tên chủ tài khoản"
                      {...form.register("manualQrAccountName")}
                    />
                    {fieldError(errors, "manualQrAccountName")}
                  </div>
                  <div className="space-y-2">
                    <FieldLabel htmlFor="manualQrTemplate" icon={Banknote}>
                      Mẫu VietQR
                    </FieldLabel>
                    <Input
                      id="manualQrTemplate"
                      placeholder="compact2"
                      {...form.register("manualQrTemplate")}
                    />
                    {fieldError(errors, "manualQrTemplate")}
                  </div>
                  <div className="space-y-2 lg:col-span-2">
                    <FieldLabel htmlFor="defaultTransferContent" icon={Banknote}>
                      Nội dung chuyển khoản thủ công
                    </FieldLabel>
                    <Input
                      id="defaultTransferContent"
                      placeholder="Ví dụ: SMARTORDER {orderCode}"
                      {...form.register("defaultTransferContent")}
                    />
                    {fieldError(errors, "defaultTransferContent")}
                    <p className="text-xs text-muted-foreground">
                      Có thể dùng biến {"{orderCode}"}, {"{amount}"} và {"{providerRef}"}.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="size-5 text-primary" />
                Cài đặt giao diện
              </CardTitle>
              <CardDescription>
                Thiết lập tên hiển thị và trạng thái cửa hàng trên giao diện
                khách hàng.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-5 lg:grid-cols-2">
              <div className="space-y-2">
                <FieldLabel htmlFor="primaryAccentColor" icon={Palette}>
                  Màu nhấn chính
                </FieldLabel>
                <div className="flex items-center gap-3">
                  <span
                    className="size-10 rounded-lg border"
                    style={{
                      backgroundColor: watched.primaryAccentColor || "#F97316",
                    }}
                  />
                  <Input
                    id="primaryAccentColor"
                    placeholder="#F97316"
                    {...form.register("primaryAccentColor")}
                  />
                </div>
                {fieldError(errors, "primaryAccentColor")}
              </div>
              <div className="lg:col-span-2">
                <ToggleField
                  checked={watched.showStoreStatusBadge}
                  description="Hiển thị nhãn đang mở bán hoặc tạm ngừng nhận đơn ở khu vực khách hàng."
                  icon={Palette}
                  label="Hiển thị badge trạng thái cửa hàng"
                  onChange={(checked) =>
                    setToggle("showStoreStatusBadge", checked)
                  }
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="size-5 text-primary" />
                Cài đặt hệ thống
              </CardTitle>
              <CardDescription>
                Quản lý trạng thái cửa hàng, thông báo ngắn và AI tư vấn món.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-5 lg:grid-cols-2">
              <div className="space-y-2">
                <FieldLabel htmlFor="storeStatus" icon={Settings}>
                  Trạng thái cửa hàng
                </FieldLabel>
                <select
                  className="h-11 w-full rounded-lg border border-input bg-card px-3 text-sm shadow-sm shadow-stone-950/5 outline-none transition-colors focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/20"
                  id="storeStatus"
                  {...form.register("storeStatus")}
                >
                  <option value="OPEN">Đang hoạt động</option>
                  <option value="PAUSED">Tạm ngừng nhận đơn</option>
                </select>
                {fieldError(errors, "storeStatus")}
              </div>
              <ToggleField
                checked={watched.aiRecommendationEnabled}
                description="Bật trợ lý gợi ý món cho khách hàng."
                icon={Bot}
                label="Bật AI tư vấn món"
                onChange={(checked) =>
                  setToggle("aiRecommendationEnabled", checked)
                }
              />
              <div className="space-y-2 lg:col-span-2">
                <FieldLabel htmlFor="customerAnnouncement" icon={Bot}>
                  Thông báo ngắn cho khách hàng
                </FieldLabel>
                <Textarea
                  className="min-h-28"
                  id="customerAnnouncement"
                  placeholder="Nhập thông báo hiển thị cho khách hàng"
                  {...form.register("customerAnnouncement")}
                />
                {fieldError(errors, "customerAnnouncement")}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="sticky bottom-4 z-10 flex flex-col gap-3 rounded-xl border bg-card/95 p-3 shadow-lg shadow-stone-950/10 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <div className="text-xs text-muted-foreground">
          {form.formState.isDirty
            ? "Bạn có thay đổi chưa lưu."
            : "Cài đặt hiện tại đã được đồng bộ."}
        </div>
        <SaveButton
          disabled={isSaving || !token || !form.formState.isDirty}
          isSaving={isSaving}
        />
      </div>
    </form>
  );
}
