"use client";

import { useMemo, useState } from "react";
import { readJson, toggleStoredValue, writeJson } from "@/lib/storage";

export function useLocalStorageSet(key: string) {
  const [values, setValues] = useState<string[]>(() => readJson<string[]>(key, []));

  const valueSet = useMemo(() => new Set(values), [values]);

  function toggle(value: string) {
    const next = toggleStoredValue(key, value);
    setValues(next);
  }

  function clear() {
    writeJson(key, []);
    setValues([]);
  }

  return { values, valueSet, toggle, clear };
}
