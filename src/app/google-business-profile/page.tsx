import type { Metadata } from "next";
import { ALL_SERVICES } from "@/data/worldbuilding";
import { ServiceDetailView } from "@/components/ServiceDetailView";

const service = ALL_SERVICES.find((s) => s.id === "google-business-profile")!;
export const metadata: Metadata = { title: service.title, description: service.description };
export default function Page() { return <ServiceDetailView service={service} />; }
