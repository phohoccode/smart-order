'use client';

import Image from 'next/image';
import { ChangeEvent, useMemo, useState } from 'react';
import { getSession } from 'next-auth/react';
import { Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { API_BASE_URL } from '@/lib/api';

const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
const maxFileSize = 5 * 1024 * 1024;

export function ProductImageUpload({ initialImageUrl = '' }: { initialImageUrl?: string }) {
  const [imageUrl, setImageUrl] = useState(initialImageUrl);
  const [localPreview, setLocalPreview] = useState('');
  const [error, setError] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const previewUrl = useMemo(() => localPreview || imageUrl, [imageUrl, localPreview]);

  async function onFileChange(event: ChangeEvent<HTMLInputElement>) {
    if (isUploading) return;

    const file = event.target.files?.[0];
    setError('');

    if (!file) return;

    if (!allowedTypes.includes(file.type)) {
      setError('Chỉ cho phép ảnh jpg, png hoặc webp.');
      return;
    }

    if (file.size > maxFileSize) {
      setError('Ảnh phải có dung lượng tối đa 5MB.');
      return;
    }

    setLocalPreview(URL.createObjectURL(file));
    setIsUploading(true);

    try {
      const session = await getSession();
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(`${API_BASE_URL}/uploads/product-images`, {
        method: 'POST',
        headers: session?.accessToken
          ? { Authorization: `Bearer ${session.accessToken}` }
          : undefined,
        body: formData,
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      const data = (await response.json()) as { imageUrl: string };
      setImageUrl(data.imageUrl);
      setLocalPreview('');
    } catch {
      setError('Tải ảnh thất bại. Vui lòng kiểm tra cấu hình R2 và thử lại.');
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className="space-y-3 lg:col-span-2">
      <input name="imageUrl" type="hidden" value={imageUrl} />
      <div className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center">
        <div className="relative flex aspect-video w-full max-w-56 items-center justify-center overflow-hidden rounded-md border bg-muted text-sm text-muted-foreground">
          {previewUrl ? (
            <Image alt="Xem trước sản phẩm" className="object-cover" fill sizes="224px" src={previewUrl} unoptimized />
          ) : (
            <span>Chưa có ảnh</span>
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <label className="text-sm font-medium" htmlFor="product-image">
            Ảnh sản phẩm
          </label>
          <Input
            accept="image/jpeg,image/png,image/webp"
            disabled={isUploading}
            id="product-image"
            onChange={onFileChange}
            type="file"
          />
          {imageUrl ? (
            <p className="truncate text-xs text-muted-foreground">{imageUrl}</p>
          ) : null}
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </div>
        <Button disabled={isUploading} type="button" variant="outline">
          <Upload className="size-4" />
          {isUploading ? 'Đang tải...' : 'Tải ảnh'}
        </Button>
      </div>
    </div>
  );
}
