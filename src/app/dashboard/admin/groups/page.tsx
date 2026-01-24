import { SectionCard } from "@/components/SectionCard";

const groups = [
  {
    name: "Halcones Sub-12",
    discipline: "Baloncesto",
    schedule: "Lun / Mie 4:00 PM",
    coach: "Coach Ramirez",
  },
  {
    name: "Batón Ballet A",
    discipline: "Batón Ballet",
    schedule: "Mar / Jue 5:00 PM",
    coach: "Profa. Diaz",
  },
];

export default function GroupsPage() {
  return (
    <section className="space-y-6">
      <SectionCard
        title="Grupos"
        description="Asignación de disciplina, categoría, horarios y entrenador."
      />
      <SectionCard title="Grupos activos">
        <div className="space-y-3">
          {groups.map((group) => (
            <div
              key={group.name}
              className="rounded-xl border border-slate-200 px-4 py-3 text-sm"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold">{group.name}</span>
                <span className="text-xs text-slate-500">
                  {group.discipline}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                {group.schedule} · {group.coach}
              </p>
            </div>
          ))}
        </div>
      </SectionCard>
    </section>
  );
}
