export function optionalString(value: FormDataEntryValue | null) {
  const text = value?.toString().trim();
  return text || undefined;
}

export function nullableString(value: FormDataEntryValue | null) {
  const text = value?.toString().trim();
  return text || null;
}

export function optionalNumber(value: FormDataEntryValue | null) {
  const text = value?.toString().trim();
  return text ? Number(text) : undefined;
}

export function nullableNumber(value: FormDataEntryValue | null) {
  const text = value?.toString().trim();
  return text ? Number(text) : null;
}

export function checkbox(value: FormDataEntryValue | null) {
  return value === "on";
}
