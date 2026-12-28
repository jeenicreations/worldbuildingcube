import { NextResponse } from "next/server";
import { deleteLead, isAdminAuthorized, updateLead } from "@/lib/leadsStore";
import { LEAD_STATUSES, type LeadStatus } from "@/data/worldbuilding";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const body = await req.json();

  const status = body?.status as LeadStatus | undefined;
  if (status && !LEAD_STATUSES.includes(status)) {
    return NextResponse.json({ error: "Invalid status value." }, { status: 400 });
  }

  const updated = await updateLead(id, {
    status,
    notes: typeof body?.notes === "string" ? body.notes.slice(0, 2000) : undefined,
  });

  if (!updated) {
    return NextResponse.json({ error: "Lead not found." }, { status: 404 });
  }
  return NextResponse.json({ lead: updated });
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const removed = await deleteLead(id);
  if (!removed) {
    return NextResponse.json({ error: "Lead not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
