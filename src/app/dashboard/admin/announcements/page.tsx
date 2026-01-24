import { SectionCard } from "@/components/SectionCard";

const announcements = [
  {
    title: "Inicio de reinscripción 2024",
    scope: "CLUB",
    date: "2024-08-15",
  },
  {
    title: "Torneo interno Baloncesto",
    scope: "DISCIPLINA",
    date: "2024-09-03",
  },
];

export default function AnnouncementsPage() {
  return (
    <section className="space-y-6">
      <SectionCard
        title="Comunicados"
        description="Segmenta comunicados por club, disciplina, grupo o atleta."
      />
      <SectionCard title="Últimos comunicados">
        <div className="space-y-3">
          {announcements.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 px-4 py-3 text-sm"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold">{item.title}</span>
                <span className="text-xs text-slate-500">{item.scope}</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">{item.date}</p>
            </div>
          ))}
        </div>
      </SectionCard>
    </section>
  );
}
