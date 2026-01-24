import { SectionCard } from "@/components/SectionCard";
import { StatusPill } from "@/components/StatusPill";

const records = [
  { athlete: "Carlos Pérez", status: "PRESENTE" },
  { athlete: "Sofía Gómez", status: "TARDE" },
  { athlete: "Luis Aquino", status: "AUSENTE" },
];

export default function CoachAttendancePage() {
  return (
    <section className="space-y-6">
      <SectionCard
        title="Asistencia"
        description="Crear sesión y pasar lista por grupo."
      />
      <SectionCard title="Sesión de hoy · Halcones Sub-12">
        <div className="space-y-3">
          {records.map((record) => (
            <div
              key={record.athlete}
              className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm"
            >
              <span>{record.athlete}</span>
              <StatusPill
                label={record.status}
                tone={record.status === "PRESENTE" ? "green" : "yellow"}
              />
            </div>
          ))}
        </div>
      </SectionCard>
    </section>
  );
}
