import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { deleteSession, getSession } from "@/server/auth-store";

export async function POST(_req: NextRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;
  const session = getSession(token);
  if (session && token) {
    deleteSession(token);
  }
  cookieStore.set("session", "", { path: "/", maxAge: 0 });
  return NextResponse.json({ ok: true });
}


