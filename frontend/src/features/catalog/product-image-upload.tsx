'use client';

import Image from 'next/image';
import {
  ChangeEvent,
  DragEvent,
  useId,
  useMemo,
  useState,
} from 'react';
import { getSession } from 'next-auth/react';
import { ImageIcon, Loader2, Trash2, UploadCloud } from 'lucide-react';

import { Button, buttonVariants } from '@/components/ui/button';
import { apiFetch } from '@/lib/api';
import { getErrorMessage } from '@/lib/api-error';
import { appToast } from '@/lib/toast';
import { cn } from '@/lib/utils';

const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
const maxFileSize = 5 * 1024 * 1024;

type ProductImageUploadProps = {
  allowRemove?: boolean;
  aspectClassName?: string;
  chooseLabel?: string;
  emptyDescription?: string;
  emptyTitle?: string;
  enableDropzone?: boolean;
  helpText?: string;
  initialImageUrl?: string;
  inputId?: string;
  invalidTypeMessage?: string;
  maxSizeMessage?: string;
  previewAlt?: string;
  replaceLabel?: string;
  title?: string;
};

export function ProductImageUpload({
  allowRemove = false,
  aspectClassName = 'aspect-[4/3]',
  chooseLabel = 'Chọn ảnh',
  emptyDescription = 'Chọn ảnh JPG, PNG hoặc WEBP.',
  emptyTitle = 'Chưa có ảnh sản phẩm',
  enableDropzone = false,
  helpText = 'PNG, JPG hoặc WEBP. Tối đa 5MB.',
  initialImageUrl = '',
  inputId,
  invalidTypeMessage = 'Chỉ cho phép ảnh JPG, PNG hoặc WEBP.',
  maxSizeMessage = 'Ảnh phải có dung lượng tối đa 5MB.',
  previewAlt = 'Xem trước sản phẩm',
  replaceLabel = 'Thay ảnh',
  title = 'Ảnh sản phẩm',
}: ProductImageUploadProps) {
  const generatedId = useId();
  const fileInputId = inputId ?? `image-upload-${generatedId}`;
  const [imageUrl, setImageUrl] = useState(initialImageUrl);
  const [localPreview, setLocalPreview] = useState('');
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const previewUrl = useMemo(
    () => localPreview || imageUrl,
    [imageUrl, localPreview],
  );

  async function uploadFile(file: File) {
    if (isUploading) return;
    setError('');

    if (!allowedTypes.includes(file.type)) {
      setError(invalidTypeMessage);
      appToast.error(invalidTypeMessage);
      return;
    }

    if (file.size > maxFileSize) {
      setError(maxSizeMessage);
      appToast.error(maxSizeMessage);
      return;
    }

    const preview = URL.createObjectURL(file);
    setFileName(file.name);
    setLocalPreview(preview);
    setIsUploading(true);

    try {
      const session = await getSession();
      const formData = new FormData();
      formData.append('file', file);

      const data = await apiFetch<{ imageUrl: string }>(
        '/uploads/product-images',
        {
          method: 'POST',
          headers: session?.accessToken
            ? { Authorization: `Bearer ${session.accessToken}` }
            : undefined,
          body: formData,
        },
      );
      setImageUrl(data.imageUrl);
      setLocalPreview('');
    } catch (error) {
      setLocalPreview('');
      const message = getErrorMessage(error);
      setError(message);
      appToast.error(message);
    } finally {
      URL.revokeObjectURL(preview);
      setIsUploading(false);
    }
  }

  async function onFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) await uploadFile(file);
    event.target.value = '';
  }

  function onDragOver(event: DragEvent<HTMLDivElement>) {
    if (!enableDropzone || isUploading) return;
    event.preventDefault();
    setIsDragging(true);
  }

  function onDragLeave(event: DragEvent<HTMLDivElement>) {
    if (!enableDropzone) return;
    event.preventDefault();
    setIsDragging(false);
  }

  async function onDrop(event: DragEvent<HTMLDivElement>) {
    if (!enableDropzone || isUploading) return;
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) await uploadFile(file);
  }

  function removeImage() {
    setImageUrl('');
    setLocalPreview('');
    setFileName('');
    setError('');
  }

  return (
    <div className="space-y-4">
      <input name="imageUrl" type="hidden" value={imageUrl} />

      <div
        className={cn(
          'relative flex w-full items-center justify-center overflow-hidden rounded-xl border bg-muted/60 transition-colors',
          aspectClassName,
          enableDropzone && 'border-dashed',
          isDragging && 'border-primary bg-accent',
        )}
        onDragLeave={onDragLeave}
        onDragOver={onDragOver}
        onDrop={onDrop}
      >
        {previewUrl ? (
          <Image
            alt={previewAlt}
            className="object-cover"
            fill
            sizes="(min-width: 1280px) 520px, 100vw"
            src={previewUrl}
            unoptimized
          />
        ) : (
          <div className="flex flex-col items-center gap-3 px-6 text-center text-muted-foreground">
            <div className="flex size-14 items-center justify-center rounded-full bg-card text-primary shadow-sm ring-1 ring-border">
              <ImageIcon className="size-7" />
            </div>
            <div>
              <div className="font-medium text-foreground">{emptyTitle}</div>
              <div className="mt-1 text-sm">{emptyDescription}</div>
              {enableDropzone ? (
                <div className="mt-1 text-xs">hoặc kéo thả ảnh vào đây</div>
              ) : null}
            </div>
          </div>
        )}

        {isUploading ? (
          <div className="absolute inset-0 flex items-center justify-center bg-background/70 text-sm font-medium">
            <Loader2 className="mr-2 size-4 animate-spin" />
            Đang tải ảnh...
          </div>
        ) : null}
      </div>

      <div className="space-y-3">
        <input
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          disabled={isUploading}
          id={fileInputId}
          onChange={onFileChange}
          type="file"
        />
        <div className="flex flex-col gap-2 sm:flex-row">
          <label
            className={cn(
              buttonVariants({ className: 'w-full', variant: 'outline' }),
              isUploading && 'pointer-events-none opacity-50',
            )}
            htmlFor={fileInputId}
          >
            <UploadCloud className="size-4" />
            {imageUrl || localPreview ? replaceLabel : chooseLabel}
          </label>
          {allowRemove && previewUrl ? (
            <Button
              className="w-full sm:w-auto"
              disabled={isUploading}
              onClick={removeImage}
              type="button"
              variant="outline"
            >
              <Trash2 className="size-4" />
              Xóa
            </Button>
          ) : null}
        </div>

        <div className="rounded-lg border bg-muted/30 p-3 text-xs text-muted-foreground">
          <div className="font-medium text-foreground">{title}</div>
          <div className="mt-1 truncate">
            {fileName || imageUrl || helpText}
          </div>
        </div>

        {error ? <p className="text-sm text-destructive">{error}</p> : null}
      </div>
    </div>
  );
}
