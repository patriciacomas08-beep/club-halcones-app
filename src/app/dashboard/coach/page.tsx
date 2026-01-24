import Link from "next/link";
import { SectionCard } from "@/components/SectionCard";

const coachModules = [
  { label: "Mis grupos", href: "/dashboard/coach/groups" },
  { label: "Asistencia", href: "/dashboard/coach/attendance" },
  { label: "Comunicados", href: "/dashboard/coach/announcements" },
];

export default function CoachDashboard() {
  return (
    <section className="space-y-6">
      <SectionCard
        title="Panel Entrenador"
        description="Control de grupos y asistencia con visibilidad de estado financiero general."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {coachModules.map((module) => (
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
