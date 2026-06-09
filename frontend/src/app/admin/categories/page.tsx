import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { PageHeader } from '@/components/shared/page-header';
import { StatusBadge } from '@/components/shared/status-badge';
import { createCategoryAction, deleteCategoryAction, updateCategoryAction } from '@/features/catalog/actions';
import { getCategories } from '@/features/catalog/api';

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="space-y-6">
      <PageHeader description="Manage product categories used across the menu." title="Categories" />
      <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">New category</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={createCategoryAction} className="space-y-4">
              <Input name="name" placeholder="Name" required />
              <Input name="slug" placeholder="Slug (optional)" />
              <Textarea name="description" placeholder="Description" />
              <label className="flex items-center gap-2 text-sm font-medium">
                <Checkbox name="isActive" defaultChecked />
                Active
              </label>
              <Button className="w-full" type="submit">Create category</Button>
            </form>
          </CardContent>
        </Card>
        <div className="space-y-3">
          {categories.map((category) => (
            <Card key={category.id}>
              <CardContent className="p-4">
                <form action={updateCategoryAction.bind(null, category.id)} className="grid gap-3 lg:grid-cols-[1fr_1fr_auto_auto] lg:items-start">
                  <Input name="name" defaultValue={category.name} required />
                  <Input name="slug" defaultValue={category.slug} />
                  <label className="flex h-10 items-center gap-2 text-sm font-medium">
                    <Checkbox name="isActive" defaultChecked={category.isActive} />
                    Active
                  </label>
                  <div className="flex items-center gap-2">
                    <StatusBadge tone={category.isActive ? 'success' : 'neutral'}>
                      {category.isActive ? 'ACTIVE' : 'INACTIVE'}
                    </StatusBadge>
                    <Button type="submit">Save</Button>
                  </div>
                  <Textarea className="lg:col-span-3" name="description" defaultValue={category.description ?? ''} />
                </form>
                <form action={deleteCategoryAction.bind(null, category.id)} className="mt-3 flex justify-end">
                  <Button size="sm" type="submit" variant="outline">
                    <Trash2 className="size-4" />
                    Delete
                  </Button>
                </form>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}