"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { formatPhone, type NequiAccount } from "@/domain/settings";

/** Número de Nequi del local, con botón para copiarlo. */
export function NequiInfo({ account }: { account: NequiAccount }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(account.number);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Sin permiso para copiar: el número sigue visible y se puede seleccionar.
    }
  };

  return (
    <div className="rounded-2xl bg-mustard/20 p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold">Nequi{account.name && ` a nombre de ${account.name}`}</p>
          <p className="font-display text-xl tabular-nums">{formatPhone(account.number)}</p>
        </div>
        <button type="button" onClick={copy} className="flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full bg-white px-4 text-sm font-bold">
          {copied ? <Check className="h-4 w-4 text-leaf" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
          <span aria-live="polite">{copied ? "Copiado" : "Copiar"}</span>
        </button>
      </div>
      <p className="mt-2 text-sm text-bark">Paga cuando te confirmemos el total por WhatsApp.</p>
    </div>
  );
}
