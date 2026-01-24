import { SectionCard } from "@/components/SectionCard";
import { StatusPill } from "@/components/StatusPill";

const disciplines = [
  "Baloncesto",
  "Volleyball",
  "Fútbol",
  "Batón Ballet",
  "Arte",
  "Tenis",
  "Gimnasia",
];

export default function DisciplinesPage() {
  return (
    <section className="space-y-6">
      <SectionCard
        title="Disciplinas"
        description="CRUD de disciplinas activas para el club."
      />
      <SectionCard title="Listado">
        <ul className="space-y-3">
          {disciplines.map((discipline) => (
            <li
              key={discipline}
              className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm"
            >
              <span>{discipline}</span>
              <StatusPill label="Activo" tone="green" />
            </li>
          ))}
        </ul>
      </SectionCard>
    </section>
  );
}
