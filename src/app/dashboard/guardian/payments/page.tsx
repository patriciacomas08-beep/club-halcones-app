import { SectionCard } from "@/components/SectionCard";
import { StatusPill } from "@/components/StatusPill";

const charges = [
  {
    concept: "Mensualidad Agosto",
    amount: "RD$1,200",
    status: "PENDIENTE",
  },
  {
    concept: "Reinscripción 2024",
    amount: "RD$2,500",
    status: "APROBADO",
  },
];

export default function GuardianPaymentsPage() {
  return (
    <section className="space-y-6">
      <SectionCard
        title="Pagos"
        description="Sube comprobantes de transferencia y revisa el historial."
      />
      <SectionCard title="Cargos pendientes">
        <div className="space-y-3">
          {charges.map((charge) => (
            <div
              key={charge.concept}
              className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm"
            >
              <div>
                <p className="font-semibold">{charge.concept}</p>
                <p className="text-xs text-slate-500">{charge.amount}</p>
              </div>
              <StatusPill
                label={charge.status}
                tone={charge.status === "APROBADO" ? "green" : "yellow"}
              />
            </div>
          ))}
        </div>
      </SectionCard>
      <SectionCard title="Registrar transferencia">
        <form className="grid gap-4 md:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">
            Monto (RD$)
            <input
              type="number"
              placeholder="1200"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2"
            />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Referencia bancaria
            <input
              type="text"
              placeholder="TRX-001"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2"
            />
          </label>
          <label className="text-sm font-medium text-slate-700 md:col-span-2">
            Comprobante (PDF/Imagen)
            <input
              type="file"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2"
            />
          </label>
          <div className="md:col-span-2">
            <button
              type="button"
              className="rounded-xl bg-halcon px-4 py-2 text-sm font-semibold text-white"
            >
              Enviar comprobante
            </button>
          </div>
        </form>
      </SectionCard>
    </section>
  );
}
