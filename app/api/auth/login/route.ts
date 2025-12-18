import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  createSession,
  findUserByEmail,
} from "@/server/auth-store";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const { email, password } =
    (body as { email?: string; password?: string }) || {};

  if (!email || !password) {
    return NextResponse.json(
      { error: "Email and password are required" },
      { status: 400 },
    );
  }

  const user = findUserByEmail(email);
  if (!user || user.password !== password) {
    return NextResponse.json(
      { error: "Invalid credentials" },
      { status: 401 },
    );
  }

  const session = createSession(user.id);
  (await cookies()).set("session", session.token, {
    httpOnly: true,
    path: "/",
  });

  return NextResponse.json({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  });
}


