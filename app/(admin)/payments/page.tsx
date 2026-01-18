import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser, canEditPayments } from "@/lib/auth";

export default async function PaymentsPage() {
  const user = await requireUser();
  const payments = await prisma.payment.findMany({
    include: { athlete: true, creadoPorUser: true },
    orderBy: { pagadoEn: "desc" }
  });

  const canEdit = canEditPayments(user.rol);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-semibold">Pagos</h2>
          <p className="text-sm text-slate-500">Historial de cobros por atleta</p>
        </div>
        {canEdit ? (
          <Link className="btn-primary" href="/payments/new">
            Registrar pago
          </Link>
        ) : null}
      </div>
      {!canEdit ? (
        <div className="rounded border border-amber-200 bg-amber-50 p-3 text-sm text-amber-700">
          Tu rol es de solo lectura. Puedes revisar pagos existentes.
        </div>
      ) : null}
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-200 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-2 py-2">Atleta</th>
              <th className="px-2 py-2">Tipo</th>
              <th className="px-2 py-2">Periodo</th>
              <th className="px-2 py-2">Monto</th>
              <th className="px-2 py-2">Método</th>
              <th className="px-2 py-2">Registrado por</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr key={payment.id} className="border-b border-slate-100">
                <td className="px-2 py-3 font-medium text-slate-800">{payment.athlete.nombreCompleto}</td>
                <td className="px-2 py-3">{payment.tipo.toLowerCase()}</td>
                <td className="px-2 py-3">{payment.periodo ?? "-"}</td>
                <td className="px-2 py-3">RD$ {payment.monto}</td>
                <td className="px-2 py-3">{payment.metodo.toLowerCase()}</td>
                <td className="px-2 py-3">{payment.creadoPorUser.nombre}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
