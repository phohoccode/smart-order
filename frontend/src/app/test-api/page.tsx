import { API_BASE_URL } from '@/lib/api';
import type { HealthResponse } from '@/types/api';

async function getHealth(): Promise<HealthResponse | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/health`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      return null;
    }

    return response.json();
  } catch {
    return null;
  }
}

export default async function TestApiPage() {
  const health = await getHealth();

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-6 py-12">
      <div>
        <h1 className="text-2xl font-semibold">Kiểm tra API</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          URL Backend: {API_BASE_URL}
        </p>
      </div>

      <section className="rounded-lg border p-4">
        <div className="text-sm font-medium">Trạng thái</div>
        {health ? (
          <pre className="mt-3 overflow-auto rounded-md bg-muted p-3 text-sm">
            {JSON.stringify(health, null, 2)}
          </pre>
        ) : (
          <p className="mt-3 text-sm text-destructive">
            Không thể kết nối tới API kiểm tra trạng thái backend.
          </p>
        )}
      </section>
    </main>
  );
}

