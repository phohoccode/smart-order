process.env.NODE_ENV = 'test';

const testDatabaseUrl = process.env.TEST_DATABASE_URL?.trim();
if (!testDatabaseUrl) {
  throw new Error(
    'TEST_DATABASE_URL is required for E2E tests. Refusing to use the development database.',
  );
}

const databaseName = new URL(testDatabaseUrl).pathname.replace(/^\//, '');
if (!databaseName.toLowerCase().includes('test')) {
  throw new Error(
    'TEST_DATABASE_URL must target a database whose name contains "test".',
  );
}

process.env.DATABASE_URL = testDatabaseUrl;
process.env.JWT_SECRET =
  process.env.JWT_SECRET || 'e2e-jwt-secret-with-at-least-32-characters';
process.env.CART_SESSION_SECRET =
  process.env.CART_SESSION_SECRET ||
  'e2e-cart-session-secret-with-at-least-32-characters';
process.env.FRONTEND_URL = 'http://localhost:3000';

for (const key of [
  'PAYOS_CLIENT_ID',
  'PAYOS_API_KEY',
  'PAYOS_CHECKSUM_KEY',
  'R2_ACCOUNT_ID',
  'R2_ACCESS_KEY_ID',
  'R2_SECRET_ACCESS_KEY',
  'R2_BUCKET_NAME',
  'R2_PUBLIC_BASE_URL',
  'SMTP_HOST',
  'SMTP_PORT',
  'SMTP_USER',
  'SMTP_PASS',
  'SMTP_FROM',
  'VAPID_PUBLIC_KEY',
  'VAPID_PRIVATE_KEY',
  'VAPID_SUBJECT',
]) {
  delete process.env[key];
}
