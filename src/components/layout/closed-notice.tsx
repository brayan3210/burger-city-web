import { Clock } from "lucide-react";
import type { OpeningHours } from "@/domain/settings";

export function ClosedNotice({ hours }: { hours: OpeningHours[] }) {
  return (
    <p role="status" className="flex items-center justify-center gap-2 bg-ketchup-deep px-4 py-2.5 text-center text-sm font-semibold text-white">
      <Clock className="h-4 w-4 shrink-0" aria-hidden />
      Ahora estamos cerrados. Atendemos {hours.map((h) => `${h.days.toLowerCase()}, ${h.time}`).join(" · ")}
    </p>
  );
}
