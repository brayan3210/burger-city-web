import { connection } from "next/server";
import { getMenuRepository } from "@/infrastructure/menu/menu-repository";

/** Lo llama el cron diario de vercel.json: Supabase Free pausa la base tras una semana sin consultas. */
export async function GET() {
  await connection();
  try {
    await getMenuRepository().getSettings();
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false }, { status: 503 });
  }
}
