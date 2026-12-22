"use client";

import { useEffect, useId, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { Loader2, X } from "lucide-react";
import clsx from "clsx";

export const inputClass =
  "h-12 w-full rounded-xl border border-line bg-ink px-4 text-cream placeholder:text-smoke/70 focus:border-gold focus:outline-none";
export const iconButton =
  "grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full text-smoke transition-colors hover:bg-ink hover:text-gold disabled:cursor-default disabled:opacity-30";

export function Field({ label, hint, className, ...props }: ComponentProps<"input"> & { label: string; hint?: string }) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      <input id={id} aria-describedby={hint ? `${id}-h` : undefined} className={inputClass} {...props} />
      {hint && (
        <p id={`${id}-h`} className="mt-1 text-sm text-smoke">
          {hint}
        </p>
      )}
    </div>
  );
}

export function ErrorText({ children }: { children: ReactNode }) {
  return children ? (
    <p role="alert" className="rounded-xl border border-ketchup bg-ketchup/15 px-4 py-3 text-sm font-semibold text-cream">
      {children}
    </p>
  ) : null;
}

export function PrimaryButton({ pending, children, className, ...props }: ComponentProps<"button"> & { pending?: boolean }) {
  return (
    <button
      type="button"
      disabled={pending}
      className={clsx(
        "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-gold px-6 font-bold text-ink transition-colors hover:bg-gold-soft disabled:cursor-wait disabled:opacity-70",
        className,
      )}
      {...props}
    >
      {pending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
}

export function Switch({ checked, onChange, label, disabled }: { checked: boolean; onChange: (v: boolean) => void; label: ReactNode; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-semibold disabled:cursor-wait"
    >
      <span aria-hidden className={clsx("relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200", checked ? "bg-gold" : "bg-line")}>
        <span className={clsx("absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-cream transition-transform duration-200", checked && "translate-x-5")} />
      </span>
      {label}
    </button>
  );
}

/** Hoja lateral. <dialog> nativo: atrapa el foco, cierra con Escape y devuelve el foco al salir. */
export function Sheet({ title, onClose, children, footer }: { title: string; onClose: () => void; children: ReactNode; footer: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.documentElement.style.overflow = "";
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      onCancel={(e) => {
        // Escape. El selector de archivos también emite «cancel», pero desde el input.
        if (e.target !== ref.current) return;
        e.preventDefault();
        onClose();
      }}
      className="m-0 ml-auto h-dvh max-h-none w-full max-w-lg border-l border-line bg-char text-cream backdrop:bg-black/70"
    >
      <div className="flex h-full flex-col">
        <header className="flex items-center justify-between border-b border-line py-3 pl-6 pr-3">
          <h2 id={id} className="font-display text-xl uppercase text-gold">
            {title}
          </h2>
          <button type="button" onClick={onClose} aria-label="Cerrar" className={iconButton}>
            <X className="h-5 w-5" aria-hidden />
          </button>
        </header>
        <div className="flex-1 space-y-5 overflow-y-auto p-6">{children}</div>
        <footer className="space-y-3 border-t border-line p-4">{footer}</footer>
      </div>
    </dialog>
  );
}

/** Borrar pide un segundo toque en el mismo botón. */
export function DeleteButton({ onDelete, pending }: { onDelete: () => void; pending: boolean }) {
  const [sure, setSure] = useState(false);
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => (sure ? onDelete() : setSure(true))}
      onBlur={() => setSure(false)}
      className={clsx(
        "min-h-12 cursor-pointer rounded-full border px-5 font-semibold transition-colors disabled:opacity-60",
        sure ? "border-ketchup bg-ketchup text-white" : "border-line text-smoke hover:border-ketchup hover:text-cream",
      )}
    >
      {sure ? "Sí, borrar" : "Borrar"}
    </button>
  );
}

export function PanelSkeleton() {
  return (
    <div role="status" aria-label="Cargando" className="space-y-3">
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} className="h-20 animate-pulse rounded-2xl bg-char" />
      ))}
    </div>
  );
}
