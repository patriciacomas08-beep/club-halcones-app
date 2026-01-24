import { SectionCard } from "@/components/SectionCard";

const charges = [
  {
    concept: "Mensualidad Agosto",
    amount: "RD$1,200",
    due: "2024-08-10",
  },
  { concept: "Reinscripción 2024", amount: "RD$2,500", due: "2024-09-01" },
];

export default function ChargesPage() {
  return (
    <section className="space-y-6">
      <SectionCard
        title="Cargos"
        description="Generación de mensualidades y reinscripciones anuales."
      />
      <SectionCard title="Cargos recientes">
        <div className="space-y-3">
          {charges.map((charge) => (
            <div
              key={charge.concept}
              className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm"
            >
              <div>
                <p className="font-semibold">{charge.concept}</p>
                <p className="text-xs text-slate-500">Vence: {charge.due}</p>
              </div>
              <span className="font-semibold text-slate-700">
                {charge.amount}
              </span>
            </div>
          ))}
        </div>
      </SectionCard>
    </section>
  );
}
