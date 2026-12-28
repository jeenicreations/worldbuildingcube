import type { Metadata } from "next";
import { ALL_SERVICES } from "@/data/worldbuilding";
import { ServiceDetailView } from "@/components/ServiceDetailView";

const service = ALL_SERVICES.find((s) => s.id === "digital-marketing")!;
const socialService = ALL_SERVICES.find((s) => s.id === "social-media-advertising")!;
export const metadata: Metadata = { title: service.title, description: service.description };

export default function Page() {
  return (
    <ServiceDetailView
      service={service}
      extraSection={
        <section id="social" className="bg-[#FF268C] text-white py-16 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D5FF40]">
              Social Media Advertising
            </p>
            <h2 className="mt-2 font-display-archivo text-3xl sm:text-5xl">
              {socialService.title}
            </h2>
            <p className="mt-3 max-w-2xl text-base text-white/90">
              {socialService.description}
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {socialService.features.map((f) => (
                <div key={f} className="rounded-2xl border border-white/25 bg-black/15 p-4 font-bold text-sm">
                  {f}
                </div>
              ))}
            </div>
          </div>
        </section>
      }
    />
  );
}
