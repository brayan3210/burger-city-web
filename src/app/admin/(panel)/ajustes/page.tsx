import type { Metadata } from "next";
import { Suspense } from "react";
import { getAdminSettings } from "@/application/admin";
import { SettingsScreen } from "@/features/admin/settings-screen";
import { PanelSkeleton } from "@/features/admin/ui";

export const metadata: Metadata = { title: "Ajustes" };

export default function SettingsPage() {
  return (
    <Suspense fallback={<PanelSkeleton />}>
      <Content />
    </Suspense>
  );
}

async function Content() {
  return <SettingsScreen settings={await getAdminSettings()} />;
}
