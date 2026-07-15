import { getEnvironmentFilePaths, validateEnvironment } from './environment';

describe('environment validation', () => {
  it('does not include development env files in test mode', () => {
    const previous = process.env.NODE_ENV;
    try {
      process.env.NODE_ENV = 'test';

      expect(getEnvironmentFilePaths('C:\\repo')).toEqual([
        'C:\\repo\\backend\\.env.test.local',
        'C:\\repo\\.env.test.local',
        'C:\\repo\\backend\\.env.test',
        'C:\\repo\\.env.test',
      ]);
    } finally {
      if (previous === undefined) delete process.env.NODE_ENV;
      else process.env.NODE_ENV = previous;
    }
  });

  it('fails fast when a production integration is incomplete', () => {
    expect(() =>
      validateEnvironment({
        NODE_ENV: 'production',
        DATABASE_URL: 'mysql://user:pass@localhost:3306/smartorder',
        FRONTEND_URL: 'https://smartorder.example',
        JWT_SECRET: 'a'.repeat(32),
        CART_SESSION_SECRET: 'b'.repeat(32),
        PAYOS_CLIENT_ID: 'configured-without-the-other-keys',
      }),
    ).toThrow('PayOS configuration is incomplete in production.');
  });

  it('uses JWT secret as a development-only cart secret fallback', () => {
    const config = validateEnvironment({
      NODE_ENV: 'development',
      DATABASE_URL: 'mysql://user:pass@localhost:3306/smartorder',
      JWT_SECRET: 'development-secret',
    });

    expect(config.CART_SESSION_SECRET).toBe('development-secret');
  });
});
