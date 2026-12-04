import { useCallback, useEffect, useState } from "react";
import { readStorage, writeStorage } from "../lib/storage";

function resolveInitialValue(initialValue) {
  return typeof initialValue === "function" ? initialValue() : initialValue;
}

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() =>
    readStorage(key, resolveInitialValue(initialValue)),
  );

  useEffect(() => {
    writeStorage(key, value);
  }, [key, value]);

  useEffect(() => {
    function handleStorage(event) {
      if (event.key === key) {
        setValue(readStorage(key, resolveInitialValue(initialValue)));
      }
    }

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [key, initialValue]);

  const reset = useCallback(() => {
    setValue(resolveInitialValue(initialValue));
  }, [initialValue]);

  return [value, setValue, reset];
}
