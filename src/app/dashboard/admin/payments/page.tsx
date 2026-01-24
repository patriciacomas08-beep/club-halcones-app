import { SectionCard } from "@/components/SectionCard";
import { StatusPill } from "@/components/StatusPill";

const payments = [
  {
    athlete: "Sofía Gómez",
    amount: "RD$1,200",
    method: "TRANSFERENCIA",
    status: "PENDIENTE",
  },
  {
    athlete: "Carlos Pérez",
    amount: "RD$2,500",
    method: "EFECTIVO",
    status: "APROBADO",
  },
];

export default function PaymentsPage() {
  return (
    <section className="space-y-6">
      <SectionCard
        title="Pagos"
        description="Validación de transferencias y registro de efectivo."
      />
      <SectionCard title="Pagos recientes">
        <div className="space-y-3">
          {payments.map((payment) => (
            <div
              key={`${payment.athlete}-${payment.method}`}
              className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm"
            >
              <div>
                <p className="font-semibold">{payment.athlete}</p>
                <p className="text-xs text-slate-500">{payment.method}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-slate-700">
                  {payment.amount}
                </span>
                <StatusPill
                  label={payment.status}
                  tone={payment.status === "APROBADO" ? "green" : "yellow"}
                />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </section>
  );
}
