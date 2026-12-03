import { useState } from "react";
export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initial;
    } catch {
      return initial;
    }
  });
  const update = (next) =>
    setValue((prev) => {
      const result = typeof next === "function" ? next(prev) : next;
      try {
        localStorage.setItem(key, JSON.stringify(result));
      } catch {}
      return result;
    });
  return [value, update];
}
