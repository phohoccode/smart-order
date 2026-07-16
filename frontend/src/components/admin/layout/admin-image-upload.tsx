import { ProductImageUpload } from "@/features/catalog/product-image-upload";

type AdminImageUploadProps = {
  allowRemove?: boolean;
  aspectClassName?: string;
  initialImageUrl?: string;
  inputId?: string;
  title?: string;
  uploadKind?: "banner" | "product";
};

export function AdminImageUpload({
  allowRemove = true,
  aspectClassName = "aspect-[4/3]",
  initialImageUrl = "",
  inputId,
  title = "Ảnh",
  uploadKind = "product",
}: AdminImageUploadProps) {
  return (
    <ProductImageUpload
      allowRemove={allowRemove}
      aspectClassName={aspectClassName}
      chooseLabel="Chọn ảnh"
      emptyDescription="PNG, JPG hoặc WEBP"
      emptyTitle={`Chưa có ${title.toLowerCase()}`}
      enableDropzone
      helpText="PNG, JPG hoặc WEBP. Tối đa 5MB."
      initialImageUrl={initialImageUrl}
      inputId={inputId}
      invalidTypeMessage="Chỉ hỗ trợ JPG, PNG hoặc WEBP."
      maxSizeMessage="Ảnh tối đa 5MB."
      previewAlt={`Xem trước ${title.toLowerCase()}`}
      replaceLabel="Thay ảnh"
      title={title}
      uploadKind={uploadKind}
    />
  );
}
