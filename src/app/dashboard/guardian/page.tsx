import Link from "next/link";
import { SectionCard } from "@/components/SectionCard";

const guardianModules = [
  { label: "Mis atletas", href: "/dashboard/guardian/athletes" },
  { label: "Inscripción/Reinscripción", href: "/dashboard/guardian/enrollment" },
  { label: "Pagos", href: "/dashboard/guardian/payments" },
  { label: "Comunicados", href: "/dashboard/guardian/announcements" },
];

export default function GuardianDashboard() {
  return (
    <section className="space-y-6">
      <SectionCard
        title="Panel Tutor"
        description="Gestiona atletas, pagos y comunicados."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {guardianModules.map((module) => (
          <Link
            key={module.label}
            href={module.href}
            className="rounded-2xl border border-slate-200 bg-white p-5 text-sm font-semibold text-slate-700 shadow-sm hover:border-halcon"
          >
            {module.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
