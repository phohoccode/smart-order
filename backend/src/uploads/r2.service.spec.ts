import { getManagedR2Key } from './r2.service';

describe('getManagedR2Key', () => {
  const baseUrl = 'https://cdn.example.com';

  it('accepts only managed product and banner prefixes', () => {
    expect(
      getManagedR2Key(
        'https://cdn.example.com/banner-images/2026/image.webp',
        baseUrl,
      ),
    ).toBe('banner-images/2026/image.webp');
    expect(
      getManagedR2Key(
        'https://evil.example/product-images/image.webp',
        baseUrl,
      ),
    ).toBeNull();
    expect(
      getManagedR2Key('https://cdn.example.com/private/secret.txt', baseUrl),
    ).toBeNull();
  });
});
