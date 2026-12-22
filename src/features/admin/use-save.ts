"use client";

import { useState, useTransition } from "react";
import type { ActionResult } from "./actions";

/** Ejecuta una acción del servidor con estado de carga y mensaje de error. */
export function useSave() {
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const save = <T,>(run: () => Promise<ActionResult<T>>, onOk?: (data: T) => void) =>
    start(async () => {
      setError(null);
      try {
        const res = await run();
        if (res.ok) onOk?.(res.data);
        else setError(res.error);
      } catch {
        setError("No hay conexión con el servidor. Intenta de nuevo.");
      }
    });
  return { pending, error, setError, save };
}
