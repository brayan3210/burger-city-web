import type { Metadata } from "next";
import { Suspense } from "react";
import { getAdminCatalog } from "@/application/admin";
import { CategoriesScreen } from "@/features/admin/categories-screen";
import { PanelSkeleton } from "@/features/admin/ui";

export const metadata: Metadata = { title: "Categorías" };

export default function CategoriesPage() {
  return (
    <Suspense fallback={<PanelSkeleton />}>
      <Content />
    </Suspense>
  );
}

async function Content() {
  const { categories } = await getAdminCatalog();
  return <CategoriesScreen categories={categories} />;
}
