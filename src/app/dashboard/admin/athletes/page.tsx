import { SectionCard } from "@/components/SectionCard";
import { StatusPill } from "@/components/StatusPill";

const athletes = [
  { name: "Carlos Pérez", status: "ACTIVO", finance: "AL_DIA" },
  { name: "Sofía Gómez", status: "APROBADO", finance: "PENDIENTE" },
];

export default function AthletesPage() {
  return (
    <section className="space-y-6">
      <SectionCard
        title="Atletas"
        description="Aprobaciones de inscripción, estado y balance general."
      />
      <SectionCard title="Listado">
        <div className="space-y-3">
          {athletes.map((athlete) => (
            <div
              key={athlete.name}
              className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm"
            >
              <span>{athlete.name}</span>
              <div className="flex items-center gap-2">
                <StatusPill label={athlete.status} tone="blue" />
                <StatusPill
                  label={athlete.finance}
                  tone={athlete.finance === "AL_DIA" ? "green" : "yellow"}
                />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </section>
  );
}
