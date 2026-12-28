import crypto from "crypto";
import { NextResponse } from "next/server";
import { isAdminAuthorized } from "@/lib/leadsStore";

export async function GET(req: Request) {
  return NextResponse.json({ authenticated: isAdminAuthorized(req) });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const password = String(body?.password || "");
  const configured = process.env.ADMIN_PASSWORD || "worldbuilding-admin";

  if (!password || password !== configured) {
    return NextResponse.json({ error: "Invalid administrator password." }, { status: 401 });
  }

  const secret = process.env.ADMIN_SESSION_SECRET || configured;
  const token = crypto.createHash("sha256").update(secret).digest("hex");

  const res = NextResponse.json({ ok: true });
  res.cookies.set("wb_admin_session", token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24,
    secure: process.env.NODE_ENV === "production",
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set("wb_admin_session", "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
