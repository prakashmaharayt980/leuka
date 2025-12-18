import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  createSession,
  createUser,
  findUserByEmail,
} from "@/server/auth-store";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const { name, email, password } =
    (body as { name?: string; email?: string; password?: string }) || {};

  if (!name || !email || !password) {
    return NextResponse.json(
      { error: "Name, email and password are required" },
      { status: 400 },
    );
  }

  const existing = findUserByEmail(email);
  if (existing) {
    return NextResponse.json(
      { error: "User already exists" },
      { status: 409 },
    );
  }

  const user = createUser({ name, email, password, role: "user" });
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


