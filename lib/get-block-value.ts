export function getBlockValue<T>(
  record: { value?: T } | null | undefined
): T | undefined {
  let value = record

  while (value && typeof value === 'object' && 'value' in value) {
    value = (value as { value?: unknown }).value
  }

  return value as T | undefined
}
