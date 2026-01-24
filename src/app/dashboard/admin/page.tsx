import Link from "next/link";
import { SectionCard } from "@/components/SectionCard";

const adminModules = [
  { label: "Disciplinas", href: "/dashboard/admin/disciplines" },
  { label: "Categorías", href: "/dashboard/admin/categories" },
  { label: "Grupos", href: "/dashboard/admin/groups" },
  { label: "Atletas", href: "/dashboard/admin/athletes" },
  { label: "Cargos", href: "/dashboard/admin/charges" },
  { label: "Pagos", href: "/dashboard/admin/payments" },
  { label: "Reportes", href: "/dashboard/admin/reports" },
  { label: "Comunicados", href: "/dashboard/admin/announcements" },
];

export default function AdminDashboard() {
  return (
    <section className="space-y-6">
      <SectionCard
        title="Panel Admin / Directiva"
        description="Configura el club, aprueba inscripciones y valida pagos."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {adminModules.map((module) => (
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
