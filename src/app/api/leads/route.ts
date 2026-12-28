import { NextResponse } from "next/server";
import { createLead, isAdminAuthorized, listLeads } from "@/lib/leadsStore";

const rateMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 12) return false;
  entry.count += 1;
  return true;
}

export async function GET(req: Request) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const leads = await listLeads();
  return NextResponse.json({ leads });
}

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "local";

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Too many submissions. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();

    // Basic server-side validation
    const fullName = String(body?.fullName || "").trim();
    const email = String(body?.email || "").trim();
    const phone = String(body?.phone || "").trim();
    const businessName = String(body?.businessName || "").trim();
    const description = String(body?.description || "").trim();

    if (!fullName || fullName.length < 2) {
      return NextResponse.json({ error: "Please enter a valid full name." }, { status: 400 });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (!phone || phone.length < 7) {
      return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
    }

    const record = await createLead({
      source: body?.source === "configurator" ? "configurator" : "contact",
      fullName: fullName.slice(0, 120),
      businessName: businessName.slice(0, 120),
      phone: phone.slice(0, 32),
      email: email.slice(0, 160),
      industry: String(body?.industry || "").slice(0, 80),
      services: Array.isArray(body?.services) ? body.services.map(String).slice(0, 20) : [],
      goals: Array.isArray(body?.goals) ? body.goals.map(String).slice(0, 20) : [],
      features: Array.isArray(body?.features) ? body.features.map(String).slice(0, 20) : [],
      timeline: String(body?.timeline || "").slice(0, 80),
      budget: body?.budget ? String(body.budget).slice(0, 80) : undefined,
      description: description.slice(0, 2000),
      ipAddress: ip,
      userAgent: req.headers.get("user-agent")?.slice(0, 300) || undefined,
    });

    return NextResponse.json({ ok: true, id: record.referenceCode, lead: record }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
