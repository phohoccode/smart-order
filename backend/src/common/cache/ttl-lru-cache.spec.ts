import { TtlLruCache } from './ttl-lru-cache';

describe('TtlLruCache', () => {
  it('expires entries and never exceeds its limit', () => {
    const cache = new TtlLruCache<string, number>(2, 100);
    cache.set('a', 1, 0);
    cache.set('b', 2, 0);
    cache.set('c', 3, 0);

    expect(cache.size).toBe(2);
    expect(cache.get('a', 50)).toBeUndefined();
    expect(cache.get('b', 101)).toBeUndefined();
    expect(cache.get('c', 50)).toBe(3);
  });
});
