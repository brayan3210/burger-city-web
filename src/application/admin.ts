import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import type { AdminCatalog, AdminSettings } from "@/domain/admin";
import { supabaseEnv } from "@/infrastructure/supabase/env";
import * as repo from "@/infrastructure/admin/admin-repository";

export const isAdminConfigured = () => supabaseEnv() !== null;

/** Correo del administrador con sesión activa, o null. Una sola consulta por petición. */
export const currentAdmin = cache(async () => (isAdminConfigured() ? repo.getAdminEmail() : null));

/** Para páginas: sin permiso, al login. */
export async function requireAdmin(): Promise<string> {
  return (await currentAdmin()) ?? redirect("/admin/login");
}

export async function getAdminCatalog(): Promise<AdminCatalog> {
  await requireAdmin();
  return repo.fetchCatalog();
}

export async function getAdminSettings(): Promise<AdminSettings> {
  await requireAdmin();
  return repo.fetchSettings();
}
