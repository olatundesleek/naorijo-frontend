export function unwrapData<T>(value: unknown): T {
  if (value && typeof value === 'object' && 'data' in value) {
    return (value as { data: T }).data;
  }
  return value as T;
}

export function collectionFrom(value: unknown): Record<string, unknown>[] {
  const data = unwrapData<unknown>(value);
  if (Array.isArray(data)) return data.filter(isRecord);
  if (isRecord(data)) {
    const collection = Object.values(data).find(Array.isArray);
    if (Array.isArray(collection)) return collection.filter(isRecord);
    return [data];
  }
  return [];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === 'object' && !Array.isArray(value));
}
