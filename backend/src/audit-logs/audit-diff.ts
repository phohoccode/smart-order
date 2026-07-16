import { Prisma } from '@prisma/client';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function getChangedFields(
  before?: Prisma.InputJsonValue | null,
  after?: Prisma.InputJsonValue | null,
): string[] {
  if (!isRecord(before) || !isRecord(after)) return [];

  const keys = new Set([...Object.keys(before), ...Object.keys(after)]);
  return Array.from(keys).filter(
    (key) => JSON.stringify(before[key]) !== JSON.stringify(after[key]),
  );
}
