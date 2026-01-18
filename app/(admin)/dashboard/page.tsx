import { prisma } from "@/lib/prisma";
import { getCurrentPeriod } from "@/lib/finance";
import { monthsBetween } from "@/lib/date";
import { StatCard } from "@/components/StatCard";
import Link from "next/link";
import { PaymentType } from "@prisma/client";

export default async function DashboardPage() {
  const currentPeriod = getCurrentPeriod();
  const athletes = await prisma.athlete.findMany({
    include: {
      payments: true
    }
  });

  const activeCount = athletes.filter((athlete) => athlete.estado === "ACTIVO").length;

  let pendingCount = 0;
  let pendingAmount = 0;
  let morosidadCount = 0;

  for (const athlete of athletes) {
    const paidCurrent = athlete.payments.some(
      (payment) => payment.tipo === PaymentType.MENSUALIDAD && payment.periodo === currentPeriod
    );
    if (!paidCurrent) {
      pendingCount += 1;
      pendingAmount += 500;
    }

    const monthsTotal = monthsBetween(athlete.createdAt, new Date());
    const monthsPaid = athlete.payments.filter((payment) => payment.tipo === PaymentType.MENSUALIDAD)
      .length;
    const monthsPending = Math.max(0, monthsTotal - monthsPaid);
    if (monthsPending >= 2) {
      morosidadCount += 1;
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Atletas activos" value={activeCount} />
        <StatCard title="Pendientes del mes" value={pendingCount} subtitle={`RD$ ${pendingAmount}`} />
        <StatCard title="Morosidad (2+ meses)" value={morosidadCount} />
      </div>
      <div className="card flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-base font-semibold text-slate-800">Accesos rápidos</h3>
          <p className="text-sm text-slate-500">Gestiona rápidamente el registro y los pagos</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link className="btn-primary" href="/athletes/new">
            Crear atleta
          </Link>
          <Link className="btn-secondary" href="/payments/new">
            Registrar pago
          </Link>
        </div>
      </div>
    </div>
  );
}
