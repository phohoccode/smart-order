import { createHash } from 'node:crypto';

const MAX_STORED_PROMPT_LENGTH = 500;

export function prepareAiLogPrompt(value: string) {
  const redacted = value
    .replace(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
    .replace(/(?:\+?84|0)(?:[ .-]?\d){9,10}\b/g, '[PHONE]')
    .replace(/\b(?:\d[ -]?){12,19}\b/g, '[NUMBER]')
    .slice(0, MAX_STORED_PROMPT_LENGTH);

  return {
    prompt: redacted,
    promptHash: createHash('sha256').update(value).digest('hex'),
  };
}

export function getAiLogExpiry(now = new Date()) {
  return new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
}
