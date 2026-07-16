import { getAiLogExpiry, prepareAiLogPrompt } from './ai-log-privacy';

describe('AI log privacy', () => {
  it('redacts common personal identifiers and keeps a stable hash', () => {
    const input = 'Gọi 0912 345 678 hoặc a@example.com, mã 4111 1111 1111 1111';
    const first = prepareAiLogPrompt(input);
    const second = prepareAiLogPrompt(input);

    expect(first.prompt).not.toContain('0912');
    expect(first.prompt).not.toContain('a@example.com');
    expect(first.prompt).not.toContain('4111');
    expect(first.promptHash).toBe(second.promptHash);
  });

  it('expires logs after thirty days', () => {
    const now = new Date('2026-07-15T00:00:00.000Z');
    expect(getAiLogExpiry(now).toISOString()).toBe('2026-08-14T00:00:00.000Z');
  });
});
