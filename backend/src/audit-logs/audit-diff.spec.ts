import { getChangedFields } from './audit-diff';

describe('getChangedFields', () => {
  it('returns only changed top-level fields', () => {
    expect(
      getChangedFields(
        { name: 'Cũ', enabled: true },
        { name: 'Mới', enabled: true, note: 'x' },
      ),
    ).toEqual(['name', 'note']);
  });
});
