import { SectionCard } from "@/components/SectionCard";
import { StatusPill } from "@/components/StatusPill";

const groups = [
  {
    name: "Halcones Sub-12",
    athletes: 14,
    attendanceRate: "92%",
  },
  {
    name: "Gimnasia Junior",
    athletes: 11,
    attendanceRate: "87%",
  },
];

export default function CoachGroupsPage() {
  return (
    <section className="space-y-6">
      <SectionCard title="Mis grupos" description="Vista rápida de grupos activos." />
      <SectionCard title="Grupos asignados">
        <div className="space-y-3">
          {groups.map((group) => (
            <div
              key={group.name}
              className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm"
            >
              <div>
                <p className="font-semibold">{group.name}</p>
                <p className="text-xs text-slate-500">
                  {group.athletes} atletas · asistencia {group.attendanceRate}
                </p>
              </div>
              <StatusPill label="Activo" tone="green" />
            </div>
          ))}
        </div>
      </SectionCard>
    </section>
  );
}
