import { Suspense } from "react";
import { requireAdmin } from "@/application/admin";
import { AdminNav } from "@/features/admin/admin-nav";
import { PanelSkeleton } from "@/features/admin/ui";

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AdminNav />
      <main className="mx-auto max-w-5xl px-4 pb-24 pt-6 sm:px-6">
        <Suspense fallback={<PanelSkeleton />}>
          <Guard>{children}</Guard>
        </Suspense>
      </main>
    </>
  );
}

/** Comprueba el permiso en el servidor antes de mostrar nada del panel. */
async function Guard({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return children;
}
