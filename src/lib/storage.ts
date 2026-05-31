export function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJson<T>(key: string, value: T) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(key, JSON.stringify(value));
}

export function toggleStoredValue(key: string, value: string) {
  const current = new Set(readJson<string[]>(key, []));

  if (current.has(value)) {
    current.delete(value);
  } else {
    current.add(value);
  }

  const next = [...current];
  writeJson(key, next);

  return next;
}
