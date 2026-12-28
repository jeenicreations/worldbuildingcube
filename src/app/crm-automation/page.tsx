import type { Metadata } from "next";
import { ALL_SERVICES } from "@/data/worldbuilding";
import { ServiceDetailView } from "@/components/ServiceDetailView";

const automation = ALL_SERVICES.find((s) => s.id === "business-automation")!;
const crm = ALL_SERVICES.find((s) => s.id === "crm-development")!;
const attendance = ALL_SERVICES.find((s) => s.id === "attendance-management")!;

export const metadata: Metadata = {
  title: "CRM, Attendance & Business Automation",
  description:
    "Custom CRM pipelines, employee attendance management software, and end-to-end business automation.",
};

export default function Page() {
  return (
    <ServiceDetailView
      service={automation}
      extraSection={
        <>
          <section id="crm" className="bg-[#FF268C] text-white py-16 sm:py-24">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D5FF40]">
                Pipeline Control
              </p>
              <h2 className="mt-2 font-display-archivo text-3xl sm:text-5xl">{crm.title}</h2>
              <p className="mt-3 max-w-2xl text-base text-white/90">{crm.description}</p>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {crm.features.map((f) => (
                  <div key={f} className="rounded-2xl border border-white/25 bg-black/15 p-4 text-sm font-bold">
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="attendance" className="bg-[#2454FF] text-white py-16 sm:py-24">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D5FF40]">
                Workforce Tracking
              </p>
              <h2 className="mt-2 font-display-archivo text-3xl sm:text-5xl">{attendance.title}</h2>
              <p className="mt-3 max-w-2xl text-base text-white/90">{attendance.description}</p>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {attendance.features.map((f) => (
                  <div key={f} className="rounded-2xl border border-white/25 bg-black/15 p-4 text-sm font-bold">
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      }
    />
  );
}
