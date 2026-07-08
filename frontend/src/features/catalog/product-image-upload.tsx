'use client';

import Image from 'next/image';
import { ChangeEvent, useMemo, useState } from 'react';
import { getSession } from 'next-auth/react';
import { ImageIcon, Loader2, UploadCloud } from 'lucide-react';

import { buttonVariants } from '@/components/ui/button';
import { apiFetch } from '@/lib/api';
import { getErrorMessage } from '@/lib/api-error';
import { appToast } from '@/lib/toast';
import { cn } from '@/lib/utils';

const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
const maxFileSize = 5 * 1024 * 1024;

export function ProductImageUpload({ initialImageUrl = '' }: { initialImageUrl?: string }) {
  const [imageUrl, setImageUrl] = useState(initialImageUrl);
  const [localPreview, setLocalPreview] = useState('');
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const previewUrl = useMemo(() => localPreview || imageUrl, [imageUrl, localPreview]);

  async function onFileChange(event: ChangeEvent<HTMLInputElement>) {
    if (isUploading) return;

    const file = event.target.files?.[0];
    setError('');

    if (!file) return;

    if (!allowedTypes.includes(file.type)) {
      const message = 'Chỉ cho phép ảnh JPG, PNG hoặc WEBP.';
      setError(message);
      appToast.error(message);
      event.target.value = '';
      return;
    }

    if (file.size > maxFileSize) {
      const message = 'Ảnh phải có dung lượng tối đa 5MB.';
      setError(message);
      appToast.error(message);
      event.target.value = '';
      return;
    }

    setFileName(file.name);
    setLocalPreview(URL.createObjectURL(file));
    setIsUploading(true);

    try {
      const session = await getSession();
      const formData = new FormData();
      formData.append('file', file);

      const data = await apiFetch<{ imageUrl: string }>('/uploads/product-images', {
        method: 'POST',
        headers: session?.accessToken
          ? { Authorization: `Bearer ${session.accessToken}` }
          : undefined,
        body: formData,
      });
      setImageUrl(data.imageUrl);
      setLocalPreview('');
    } catch (error) {
      const message = getErrorMessage(error);
      setError(message);
      appToast.error(message);
    } finally {
      setIsUploading(false);
      event.target.value = '';
    }
  }

  return (
    <div className="space-y-4">
      <input name="imageUrl" type="hidden" value={imageUrl} />

      <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border bg-muted/60">
        {previewUrl ? (
          <Image
            alt="Xem trước sản phẩm"
            className="object-cover"
            fill
            sizes="(min-width: 1280px) 332px, 100vw"
            src={previewUrl}
            unoptimized
          />
        ) : (
          <div className="flex flex-col items-center gap-3 px-6 text-center text-muted-foreground">
            <div className="flex size-14 items-center justify-center rounded-full bg-card text-primary shadow-sm ring-1 ring-border">
              <ImageIcon className="size-7" />
            </div>
            <div>
              <div className="font-medium text-foreground">Chưa có ảnh sản phẩm</div>
              <div className="mt-1 text-sm">Chọn ảnh JPG, PNG hoặc WEBP.</div>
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
          id="product-image"
          onChange={onFileChange}
          type="file"
        />
        <label
          className={cn(
            buttonVariants({ className: 'w-full', variant: 'outline' }),
            isUploading && 'pointer-events-none opacity-50',
          )}
          htmlFor="product-image"
        >
          <UploadCloud className="size-4" />
          {imageUrl || localPreview ? 'Thay ảnh' : 'Chọn ảnh'}
        </label>

        <div className="rounded-lg border bg-muted/30 p-3 text-xs text-muted-foreground">
          <div className="font-medium text-foreground">Ảnh sản phẩm</div>
          <div className="mt-1 truncate">
            {fileName || imageUrl || 'PNG, JPG hoặc WEBP. Tối đa 5MB.'}
          </div>
        </div>

        {error ? <p className="text-sm text-destructive">{error}</p> : null}
      </div>
    </div>
  );
}
