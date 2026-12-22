import { useSyncExternalStore } from "react";

const noop = () => () => {};
/** true solo en el cliente: evita desajustes de hidratación con lo guardado en localStorage. */
export const useHydrated = () =>
  useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
