import { Filter } from 'lucide-react';
import { SubmitButton } from '@/components/shared/loading-button';
import { Input } from '@/components/ui/input';
import type { RevenueRange } from './types';

export function RevenueLọcs({ range }: { range: RevenueRange }) {
  return (
    <form className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center" action="/admin/revenue">
      <Input aria-label="From date" className="sm:w-40" defaultValue={range.from} name="from" type="date" />
      <Input aria-label="To date" className="sm:w-40" defaultValue={range.to} name="to" type="date" />
      <SubmitButton loadingText="Đang lọc..." type="submit">
        <Filter className="mr-2 size-4" />
        Lọc
      </SubmitButton>
    </form>
  );
}


