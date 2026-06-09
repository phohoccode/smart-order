import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/shared/page-header';
import { StatusBadge } from '@/components/shared/status-badge';
import { getAuthSession } from '@/lib/auth';

const summaryCards = [
  { title: 'Today revenue', value: '0 VND', status: 'Ready for Phase 13' },
  { title: 'Open orders', value: '0', status: 'Ready for Phase 9' },
  { title: 'Products', value: 'Seeded', status: 'Ready for Phase 5' },
  { title: 'Staff attendance', value: 'Active', status: 'Ready for Phase 6' },
];

export default async function AdminDashboardPage() {
  const session = await getAuthSession();

  return (
    <div className="space-y-6">
      <PageHeader
        description={`Signed in as ${session?.user.name ?? 'Admin'}. This dashboard shell will receive business data in later phases.`}
        title="Dashboard"
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-2xl font-semibold">{card.value}</div>
              <StatusBadge tone="info">{card.status}</StatusBadge>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Revenue chart area</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-64 items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground">
              Chart placeholder
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Operations overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-64 items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground">
              Metrics placeholder
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}