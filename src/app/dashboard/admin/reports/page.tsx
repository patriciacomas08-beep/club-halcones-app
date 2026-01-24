import { SectionCard } from "@/components/SectionCard";

export default function ReportsPage() {
  return (
    <section className="space-y-6">
      <SectionCard
        title="Reportes"
        description="Pagos y asistencia con exportación CSV."
      />
      <SectionCard title="Exportaciones rápidas">
        <div className="flex flex-wrap gap-3">
          <button className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600">
            Exportar pagos (CSV)
          </button>
          <button className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600">
            Exportar asistencia (CSV)
          </button>
        </div>
        <p className="mt-3 text-xs text-slate-500">
          La lógica de exportación vive en <code>src/lib/csv.ts</code>.
        </p>
      </SectionCard>
    </section>
  );
}
