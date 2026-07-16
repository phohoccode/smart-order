import { join } from 'node:path';

const REQUIRED_PRODUCTION_GROUPS = {
  PayOS: [
    'PAYOS_CLIENT_ID',
    'PAYOS_API_KEY',
    'PAYOS_CHECKSUM_KEY',
    'PAYOS_RETURN_URL',
    'PAYOS_CANCEL_URL',
  ],
  R2: [
    'R2_ACCOUNT_ID',
    'R2_ACCESS_KEY_ID',
    'R2_SECRET_ACCESS_KEY',
    'R2_BUCKET_NAME',
    'R2_PUBLIC_BASE_URL',
  ],
  SMTP: ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'SMTP_FROM'],
  VAPID: ['VAPID_PUBLIC_KEY', 'VAPID_PRIVATE_KEY', 'VAPID_SUBJECT'],
} as const;

export function getEnvironmentFilePaths(cwd = process.cwd()) {
  const environment = process.env.NODE_ENV?.trim() || 'development';
  const names = [`.env.${environment}.local`, `.env.${environment}`];
  if (environment !== 'test') names.push('.env');

  return names.flatMap((name) => [join(cwd, 'backend', name), join(cwd, name)]);
}

export function validateEnvironment(
  input: Record<string, unknown>,
): Record<string, unknown> {
  const config = { ...input };
  const environment = stringValue(config.NODE_ENV) || 'development';
  if (!['development', 'test', 'production'].includes(environment)) {
    throw new Error('NODE_ENV must be development, test, or production.');
  }
  config.NODE_ENV = environment;

  requireValues(config, ['DATABASE_URL', 'JWT_SECRET']);

  if (!stringValue(config.CART_SESSION_SECRET)) {
    if (environment === 'production') {
      throw new Error('CART_SESSION_SECRET is required in production.');
    }
    config.CART_SESSION_SECRET = config.JWT_SECRET;
  }

  validateUrl(config, 'DATABASE_URL', ['mysql:', 'mariadb:']);
  validateUrl(config, 'FRONTEND_URL', ['http:', 'https:'], true);
  validatePositiveInteger(config, 'PORT');
  validatePositiveInteger(config, 'SMTP_PORT');
  validatePositiveInteger(config, 'PAYOS_PAYMENT_EXPIRES_IN_MINUTES');
  validateUrl(config, 'PAYOS_RETURN_URL', ['http:', 'https:']);
  validateUrl(config, 'PAYOS_CANCEL_URL', ['http:', 'https:']);

  if (environment === 'production') {
    requireValues(config, ['FRONTEND_URL', 'CART_SESSION_SECRET']);
    requireSecret(config, 'JWT_SECRET');
    requireSecret(config, 'CART_SESSION_SECRET');

    const origins = stringValue(config.FRONTEND_URL)
      .split(',')
      .map((origin) => origin.trim())
      .filter(Boolean);
    if (!origins.length || origins.includes('*')) {
      throw new Error(
        'FRONTEND_URL must contain explicit origins in production.',
      );
    }

    for (const [name, keys] of Object.entries(REQUIRED_PRODUCTION_GROUPS)) {
      try {
        requireValues(config, [...keys]);
      } catch {
        throw new Error(`${name} configuration is incomplete in production.`);
      }
    }
  } else {
    for (const [name, keys] of Object.entries(REQUIRED_PRODUCTION_GROUPS)) {
      const configured = keys.filter((key) => stringValue(config[key]));
      if (configured.length > 0 && configured.length < keys.length) {
        throw new Error(`${name} configuration is incomplete.`);
      }
    }
  }

  return config;
}

function requireValues(config: Record<string, unknown>, keys: string[]) {
  const missing = keys.filter((key) => !stringValue(config[key]));
  if (missing.length) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}.`,
    );
  }
}

function requireSecret(config: Record<string, unknown>, key: string) {
  const value = stringValue(config[key]);
  if (value.length < 32 || /replace|example|your_/i.test(value)) {
    throw new Error(
      `${key} must be a non-placeholder secret of at least 32 characters.`,
    );
  }
}

function validatePositiveInteger(config: Record<string, unknown>, key: string) {
  const value = stringValue(config[key]);
  if (!value) return;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error(`${key} must be a positive integer.`);
  }
}

function validateUrl(
  config: Record<string, unknown>,
  key: string,
  protocols: string[],
  commaSeparated = false,
) {
  const value = stringValue(config[key]);
  if (!value) return;
  const values = commaSeparated ? value.split(',') : [value];

  for (const entry of values) {
    let url: URL;
    try {
      url = new URL(entry.trim());
    } catch {
      throw new Error(`${key} must contain a valid URL.`);
    }
    if (!protocols.includes(url.protocol)) {
      throw new Error(`${key} uses an unsupported protocol.`);
    }
  }
}

function stringValue(value: unknown) {
  return typeof value === 'string' ? value.trim() : '';
}
