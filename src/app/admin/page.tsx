"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Download, Lock, LogOut, RefreshCw, Search, Trash2 } from "lucide-react";
import {
  ALL_SERVICES,
  BRAND,
  LEAD_STATUSES,
  PORTFOLIO_PROJECTS,
  type LeadStatus,
} from "@/data/worldbuilding";
import type { LeadRecord } from "@/lib/leadsStore";

export default function AdminDashboardPage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);

  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [selectedLead, setSelectedLead] = useState<LeadRecord | null>(null);
  const [activeTab, setActiveTab] = useState<"leads" | "portfolio" | "services" | "settings">("leads");

  const loadLeads = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/leads");
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      setLeads(data.leads || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetch("/api/admin/auth")
      .then((r) => r.json())
      .then((d) => {
        setAuthenticated(Boolean(d.authenticated));
        if (d.authenticated) loadLeads();
      })
      .catch(() => setAuthenticated(false));
  }, [loadLeads]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      setAuthError("Invalid password. Configure ADMIN_PASSWORD in .env.local.");
      return;
    }
    setAuthenticated(true);
    setPassword("");
    loadLeads();
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setLeads([]);
    setSelectedLead(null);
  };

  const handleStatusChange = async (id: string, status: LeadStatus) => {
    const res = await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
      if (selectedLead?.id === id) setSelectedLead((s) => (s ? { ...s, status } : s));
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/leads/${id}`, { method: "DELETE" });
    if (res.ok) {
      setLeads((prev) => prev.filter((l) => l.id !== id));
      if (selectedLead?.id === id) setSelectedLead(null);
    }
  };

  const filteredLeads = useMemo(() => {
    return leads.filter((l) => {
      if (statusFilter !== "All" && l.status !== statusFilter) return false;
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        l.fullName.toLowerCase().includes(q) ||
        l.businessName.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.referenceCode.toLowerCase().includes(q)
      );
    });
  }, [leads, search, statusFilter]);

  const exportCsv = () => {
    const headers = [
      "Reference",
      "Source",
      "Status",
      "Full Name",
      "Business Name",
      "Phone",
      "Email",
      "Industry",
      "Services",
      "Goals",
      "Features",
      "Timeline",
      "Budget",
      "Created At",
    ];
    const rows = filteredLeads.map((l) => [
      l.referenceCode,
      l.source,
      l.status,
      l.fullName,
      l.businessName,
      l.phone,
      l.email,
      l.industry,
      l.services.join(" | "),
      l.goals.join(" | "),
      l.features.join(" | "),
      l.timeline,
      l.budget || "",
      l.createdAt,
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `worldbuilding-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (authenticated === null) {
    return (
      <div className="pt-32 pb-24 text-center text-sm text-[#101010]/60">
        Checking session...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="pt-32 pb-24 px-4 bg-[#FAFAF7] min-h-screen flex items-center justify-center">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md rounded-[28px] border-2 border-[#101010] bg-white p-8 wb-brutal-shadow space-y-5"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#101010] text-[#D5FF40]">
              <Lock className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-display-sora text-xl font-bold">Admin Dashboard</h1>
              <p className="text-xs text-[#101010]/60">WORLDBUILDING Lead &amp; CMS Console</p>
            </div>
          </div>

          <input
            type="password"
            required
            placeholder="Enter ADMIN_PASSWORD"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-[#101010]/20 bg-[#FAFAF7] px-4 py-3 text-sm outline-none focus:border-[#2454FF]"
          />
          {authError && <p className="text-xs font-semibold text-[#FF268C]">{authError}</p>}
          <button
            type="submit"
            className="w-full rounded-full bg-[#101010] py-3 text-xs font-bold uppercase tracking-wider text-[#D5FF40]"
          >
            Sign In
          </button>
          <p className="text-[11px] text-[#101010]/50">
            Set <code>ADMIN_PASSWORD</code> and <code>ADMIN_SESSION_SECRET</code> in your environment before deploying to production.
          </p>
        </form>
      </div>
    );
  }

  const newCount = leads.filter((l) => l.status === "New").length;
  const configCount = leads.filter((l) => l.source === "configurator").length;
  const convertedCount = leads.filter((l) => l.status === "Converted").length;

  return (
    <div className="pt-24 pb-20 bg-[#FAFAF7] min-h-screen">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2454FF]">
              Protected Console
            </p>
            <h1 className="font-display-archivo text-3xl sm:text-4xl text-[#101010]">
              Admin Dashboard
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={loadLeads}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#101010]/20 bg-white px-4 py-2 text-xs font-bold"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#D5FF40] px-4 py-2 text-xs font-bold text-[#101010]"
            >
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#101010] px-4 py-2 text-xs font-bold text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Leads", value: leads.length, bg: "#101010", fg: "#FFFFFF" },
            { label: "New Inquiries", value: newCount, bg: "#D5FF40", fg: "#101010" },
            { label: "Configurator Plans", value: configCount, bg: "#2454FF", fg: "#FFFFFF" },
            { label: "Converted", value: convertedCount, bg: "#00B894", fg: "#FFFFFF" },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-[22px] p-5 border-2 border-[#101010]/10"
              style={{ backgroundColor: kpi.bg, color: kpi.fg }}
            >
              <p className="text-[11px] font-bold uppercase tracking-wider opacity-75">{kpi.label}</p>
              <p className="mt-2 font-display-archivo text-3xl sm:text-4xl">{kpi.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {[
            { id: "leads", label: "Leads & Inquiries" },
            { id: "portfolio", label: "Concept Portfolio" },
            { id: "services", label: "Services" },
            { id: "settings", label: "Company Settings" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider ${
                activeTab === tab.id
                  ? "bg-[#101010] text-[#D5FF40]"
                  : "bg-white border border-[#101010]/15 text-[#101010]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "leads" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-8 rounded-[24px] border-2 border-[#101010]/10 bg-white p-5 space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-3 h-4 w-4 text-[#101010]/40" />
                  <input
                    placeholder="Search leads by name, business, email, ref..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full rounded-xl border border-[#101010]/15 bg-[#FAFAF7] pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#2454FF]"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-[#101010]/15 bg-[#FAFAF7] px-3 py-2.5 text-sm font-semibold"
                >
                  <option value="All">All Statuses</option>
                  {LEAD_STATUSES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              {filteredLeads.length === 0 ? (
                <div className="py-12 text-center text-sm text-[#101010]/55">
                  No submissions yet. Submit the Contact form or Build Your Business configurator to see leads appear live.
                </div>
              ) : (
                <div className="divide-y divide-[#101010]/10">
                  {filteredLeads.map((lead) => (
                    <div
                      key={lead.id}
                      onClick={() => setSelectedLead(lead)}
                      className={`py-3.5 px-3 rounded-xl cursor-pointer transition-colors flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 ${
                        selectedLead?.id === lead.id ? "bg-[#D5FF40]/35" : "hover:bg-[#FAFAF7]"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-bold text-[#101010]">
                          {lead.fullName}{" "}
                          <span className="text-xs font-mono font-normal text-[#101010]/50">
                            {lead.referenceCode}
                          </span>
                        </p>
                        <p className="text-xs text-[#101010]/65">
                          {lead.businessName || "—"} • {lead.source === "configurator" ? "Configurator" : "Contact Form"}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-[#101010] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#D5FF40]">
                          {lead.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-4 rounded-[24px] border-2 border-[#101010]/10 bg-white p-5">
              {!selectedLead ? (
                <p className="text-sm text-[#101010]/55 py-10 text-center">
                  Select a lead to inspect full requirements and update status.
                </p>
              ) : (
                <div className="space-y-4 text-sm">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[10px] font-mono uppercase text-[#101010]/50">
                        {selectedLead.referenceCode}
                      </p>
                      <h3 className="font-display-sora text-lg font-bold">{selectedLead.fullName}</h3>
                      <p className="text-xs text-[#101010]/65">{selectedLead.businessName}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDelete(selectedLead.id)}
                      aria-label="Delete lead"
                      className="rounded-full p-2 text-[#FF268C] hover:bg-[#FF268C]/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="space-y-1 text-xs">
                    <p><strong>Email:</strong> {selectedLead.email}</p>
                    <p><strong>Phone:</strong> {selectedLead.phone}</p>
                    <p><strong>Industry:</strong> {selectedLead.industry || "—"}</p>
                    <p><strong>Timeline:</strong> {selectedLead.timeline || "—"}</p>
                    <p><strong>Budget:</strong> {selectedLead.budget || "Not specified"}</p>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[#101010]/55">
                      Lead Status
                    </label>
                    <select
                      value={selectedLead.status}
                      onChange={(e) => handleStatusChange(selectedLead.id, e.target.value as LeadStatus)}
                      className="w-full rounded-xl border border-[#101010]/20 bg-[#FAFAF7] px-3 py-2 text-xs font-bold"
                    >
                      {LEAD_STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  {selectedLead.services.length > 0 && (
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#101010]/55 mb-1">
                        Selected Services
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedLead.services.map((s) => (
                          <span key={s} className="rounded-full bg-[#101010] px-2.5 py-0.5 text-[11px] font-bold text-[#D5FF40]">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedLead.description && (
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#101010]/55 mb-1">
                        Project Notes
                      </p>
                      <p className="rounded-xl bg-[#FAFAF7] p-3 text-xs leading-relaxed">
                        {selectedLead.description}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "portfolio" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PORTFOLIO_PROJECTS.map((p) => (
              <div key={p.id} className="rounded-2xl border border-[#101010]/10 bg-white p-5 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#2454FF]">
                  {p.category} • {p.conceptBadge}
                </span>
                <h3 className="font-bold text-sm">{p.title}</h3>
                <p className="text-xs text-[#101010]/65">{p.industry}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "services" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ALL_SERVICES.map((s) => (
              <div key={s.id} className="rounded-2xl border border-[#101010]/10 bg-white p-5 space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF268C]">
                  {s.cinematicWord}
                </span>
                <h3 className="font-bold text-sm">{s.title}</h3>
                <p className="text-xs text-[#101010]/65">{s.tagline}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "settings" && (
          <div className="rounded-[24px] border-2 border-[#101010]/10 bg-white p-6 space-y-3 max-w-2xl text-sm">
            <h2 className="font-display-sora text-xl font-bold">Environment &amp; Integration Status</h2>
            <p className="text-[#101010]/70">
              Company contact details and database persistence are configured via environment variables in <code>.env.local</code> (see <code>.env.example</code>).
            </p>
            <div className="rounded-xl bg-[#FAFAF7] p-4 space-y-1.5 text-xs font-mono">
              <p>NEXT_PUBLIC_SITE_URL = {BRAND.domain}</p>
              <p>NEXT_PUBLIC_COMPANY_EMAIL = {BRAND.contactEmail}</p>
              <p>NEXT_PUBLIC_COMPANY_PHONE = {BRAND.contactPhone || "(unset)"}</p>
              <p>NEXT_PUBLIC_WHATSAPP_NUMBER = {BRAND.whatsappNumber || "(unset)"}</p>
              <p>NEXT_PUBLIC_COMPANY_LOCATION = {BRAND.officeLocation}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
