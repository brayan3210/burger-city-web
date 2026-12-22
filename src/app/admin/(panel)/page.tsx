import { Suspense } from "react";
import { getAdminCatalog } from "@/application/admin";
import { ProductsScreen } from "@/features/admin/products-screen";
import { PanelSkeleton } from "@/features/admin/ui";

export default function ProductsPage() {
  return (
    <Suspense fallback={<PanelSkeleton />}>
      <Content />
    </Suspense>
  );
}

async function Content() {
  return <ProductsScreen catalog={await getAdminCatalog()} />;
}
