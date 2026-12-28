import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";
import type { LeadStatus } from "@/data/worldbuilding";

export interface LeadRecord {
  id: string;
  referenceCode: string;
  source: "contact" | "configurator";
  fullName: string;
  businessName: string;
  phone: string;
  email: string;
  industry: string;
  services: string[];
  goals: string[];
  features: string[];
  timeline: string;
  budget?: string;
  description: string;
  status: LeadStatus;
  notes: string;
  createdAt: string;
}

const LOCAL_STORE_PATH = path.join(process.cwd(), ".data", "leads.json");

function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

async function readLocalLeads(): Promise<LeadRecord[]> {
  try {
    const raw = await fs.readFile(LOCAL_STORE_PATH, "utf-8");
    return JSON.parse(raw) as LeadRecord[];
  } catch {
    return [];
  }
}

async function writeLocalLeads(leads: LeadRecord[]): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_STORE_PATH), { recursive: true });
  await fs.writeFile(LOCAL_STORE_PATH, JSON.stringify(leads, null, 2), "utf-8");
}

export async function createLead(
  input: Omit<LeadRecord, "id" | "referenceCode" | "status" | "notes" | "createdAt"> & {
    ipAddress?: string;
    userAgent?: string;
  }
): Promise<LeadRecord> {
  const id = crypto.randomUUID();
  const referenceCode = `WB-${Date.now().toString(36).toUpperCase().slice(-5)}`;
  const createdAt = new Date().toISOString();

  const record: LeadRecord = {
    id,
    referenceCode,
    source: input.source,
    fullName: input.fullName,
    businessName: input.businessName,
    phone: input.phone,
    email: input.email,
    industry: input.industry,
    services: input.services,
    goals: input.goals,
    features: input.features,
    timeline: input.timeline,
    budget: input.budget,
    description: input.description,
    status: "New",
    notes: "",
    createdAt,
  };

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { error } = await supabase.from("leads").insert({
      id: record.id,
      reference_code: record.referenceCode,
      source: record.source,
      full_name: record.fullName,
      business_name: record.businessName,
      phone: record.phone,
      email: record.email,
      industry: record.industry,
      services: record.services,
      goals: record.goals,
      features: record.features,
      timeline: record.timeline,
      budget: record.budget ?? null,
      description: record.description,
      status: record.status,
      notes: record.notes,
      ip_address: input.ipAddress ?? null,
      user_agent: input.userAgent ?? null,
    });
    if (error) {
      console.error("Supabase insert failed, falling back to local store:", error.message);
      const list = await readLocalLeads();
      list.unshift(record);
      await writeLocalLeads(list);
    }
    return record;
  }

  const list = await readLocalLeads();
  list.unshift(record);
  await writeLocalLeads(list);
  return record;
}

export async function listLeads(): Promise<LeadRecord[]> {
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) {
      return data.map((row) => ({
        id: row.id,
        referenceCode: row.reference_code,
        source: row.source,
        fullName: row.full_name,
        businessName: row.business_name || "",
        phone: row.phone,
        email: row.email,
        industry: row.industry || "",
        services: Array.isArray(row.services) ? row.services : [],
        goals: Array.isArray(row.goals) ? row.goals : [],
        features: Array.isArray(row.features) ? row.features : [],
        timeline: row.timeline || "",
        budget: row.budget || undefined,
        description: row.description || "",
        status: row.status as LeadStatus,
        notes: row.notes || "",
        createdAt: row.created_at,
      }));
    }
  }
  return readLocalLeads();
}

export async function updateLead(
  id: string,
  patch: { status?: LeadStatus; notes?: string }
): Promise<LeadRecord | null> {
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("leads")
      .update({
        ...(patch.status ? { status: patch.status } : {}),
        ...(patch.notes !== undefined ? { notes: patch.notes } : {}),
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .select()
      .single();
    if (!error && data) {
      return {
        id: data.id,
        referenceCode: data.reference_code,
        source: data.source,
        fullName: data.full_name,
        businessName: data.business_name || "",
        phone: data.phone,
        email: data.email,
        industry: data.industry || "",
        services: Array.isArray(data.services) ? data.services : [],
        goals: Array.isArray(data.goals) ? data.goals : [],
        features: Array.isArray(data.features) ? data.features : [],
        timeline: data.timeline || "",
        budget: data.budget || undefined,
        description: data.description || "",
        status: data.status as LeadStatus,
        notes: data.notes || "",
        createdAt: data.created_at,
      };
    }
  }

  const list = await readLocalLeads();
  const idx = list.findIndex((l) => l.id === id);
  if (idx === -1) return null;
  list[idx] = {
    ...list[idx],
    ...(patch.status ? { status: patch.status } : {}),
    ...(patch.notes !== undefined ? { notes: patch.notes } : {}),
  };
  await writeLocalLeads(list);
  return list[idx];
}

export async function deleteLead(id: string): Promise<boolean> {
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { error } = await supabase.from("leads").delete().eq("id", id);
    if (!error) return true;
  }
  const list = await readLocalLeads();
  const next = list.filter((l) => l.id !== id);
  if (next.length === list.length) return false;
  await writeLocalLeads(next);
  return true;
}

export function isAdminAuthorized(req: Request): boolean {
  const cookieHeader = req.headers.get("cookie") || "";
  const match = cookieHeader.match(/wb_admin_session=([^;]+)/);
  const token = match ? match[1] : "";
  const expected = process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || "worldbuilding-admin";
  if (!token) return false;
  const expectedHash = crypto.createHash("sha256").update(expected).digest("hex");
  return token === expectedHash;
}
