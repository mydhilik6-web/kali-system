import { NextResponse } from "next/server";
import { requireUser } from "@/lib/supabase/server";

export async function withUser(handler: (context: Awaited<ReturnType<typeof requireUser>> & { body: any }) => Promise<Response>) {
  const context = await requireUser();
  if (context.response) return context.response;
  return handler({ ...context, body: null });
}

export async function readJson(request: Request) {
  try {
    return await request.json();
  } catch {
    return {};
  }
}

export function ok(data: unknown, status = 200) {
  return NextResponse.json(data, { status });
}

export function badRequest(message: string) {
  return NextResponse.json({ error: message }, { status: 400 });
}

export function todayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}

export const fallbackKaliMessage = "> KALI: REQUEST PROCESSED. SYSTEM STATE UPDATED.";
