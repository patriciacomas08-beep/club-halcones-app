import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser, canManageAthletes, canEditPayments } from "@/lib/auth";
import { calculateDebt, calculateMonthlyDebt, getCurrentPeriod } from "@/lib/finance";
import { monthsBetween } from "@/lib/date";
import { PaymentType } from "@prisma/client";
import { notFound } from "next/navigation";

export default async function AthleteDetailPage({
  params,
  searchParams
}: {
  params: { id: string };
  searchParams: { error?: string; success?: string };
}) {
  const user = await requireUser();
  const athlete = await prisma.athlete.findUnique({
    where: { id: params.id },
    include: {
      disciplines: { include: { discipline: true } },
      payments: { orderBy: { pagadoEn: "desc" } },
      uniforms: true
    }
  });

  if (!athlete) notFound();

  const currentPeriod = getCurrentPeriod();
  const monthsTotal = monthsBetween(athlete.createdAt, new Date());
  const monthsPaid = athlete.payments.filter((payment) => payment.tipo === PaymentType.MENSUALIDAD).length;
  const monthsPending = Math.max(0, monthsTotal - monthsPaid);
  const debt = calculateDebt({ payments: athlete.payments, uniforms: athlete.uniforms, periodsDue: monthsPending });
  const monthlyStatus = calculateMonthlyDebt({ payments: athlete.payments, currentPeriod });

  const canEdit = canManageAthletes(user.rol);
  const canPay = canEditPayments(user.rol);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-semibold">Perfil del atleta</h2>
          <p className="text-sm text-slate-500">Detalle, pagos y estado de deuda</p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Link className="btn-secondary" href="/athletes">
            Volver
          </Link>
          {canPay ? (
            <Link className="btn-primary" href={`/payments/new?athleteId=${athlete.id}`}>
              Registrar pago
            </Link>
          ) : null}
        </div>
      </div>
      {searchParams.error ? (
        <div className="rounded border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
          {searchParams.error}
        </div>
      ) : null}
      {searchParams.success ? (
        <div className="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
          {searchParams.success}
        </div>
      ) : null}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card lg:col-span-2">
          <div className="flex items-center gap-4">
            {athlete.foto2x2Url ? (
              <img
                src={athlete.foto2x2Url}
                alt={`Foto ${athlete.nombreCompleto}`}
                className="h-24 w-24 rounded object-cover"
              />
            ) : (
              <div className="flex h-24 w-24 items-center justify-center rounded bg-slate-100 text-sm text-slate-500">
                Sin foto
              </div>
            )}
            <div>
              <h3 className="text-xl font-semibold text-slate-900">{athlete.nombreCompleto}</h3>
              <p className="text-sm text-slate-500">{athlete.cedula}</p>
              <p className="text-sm text-slate-500">{athlete.telefono}</p>
            </div>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase text-slate-500">Dirección</p>
              <p className="text-sm text-slate-700">{athlete.direccion}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase text-slate-500">Responsable</p>
              <p className="text-sm text-slate-700">
                {athlete.nombreResponsable ?? "No aplica"} / {athlete.telefonoResponsable ?? ""}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase text-slate-500">Seguro médico</p>
              <p className="text-sm text-slate-700">
                {athlete.tieneSeguroMedico ? `Sí (${athlete.proveedorSeguro ?? ""})` : "No"}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase text-slate-500">Disciplinas</p>
              <p className="text-sm text-slate-700">
                {athlete.disciplines.map((item) => item.discipline.nombre).join(", ")}
              </p>
            </div>
          </div>
        </div>
        <div className="card space-y-3">
          <h4 className="text-sm font-semibold text-slate-800">Resumen de deuda</h4>
          <div className="text-sm">
            <p>Mensualidades pendientes: RD$ {debt.pendingMonthly}</p>
            <p>Inscripción pendiente: RD$ {debt.pendingInscripcion}</p>
            <p>Uniformes pendientes: RD$ {debt.pendingUniforms}</p>
            <p className="mt-2 text-base font-semibold">Total: RD$ {debt.total}</p>
          </div>
          <div className="rounded border border-slate-200 bg-slate-50 p-2 text-xs text-slate-600">
            Estado mes actual: {monthlyStatus === 0 ? "Pagado" : "Pendiente"}
          </div>
        </div>
      </div>
      <div className="card">
        <h4 className="text-base font-semibold text-slate-800">Actualizar datos</h4>
        <form className="mt-4 grid gap-4 md:grid-cols-2" action={`/api/athletes/${athlete.id}`} method="post">
          <div>
            <label className="label" htmlFor="telefono">
              Teléfono
            </label>
            <input className="input" id="telefono" name="telefono" defaultValue={athlete.telefono} disabled={!canEdit} />
          </div>
          <div>
            <label className="label" htmlFor="direccion">
              Dirección
            </label>
            <input className="input" id="direccion" name="direccion" defaultValue={athlete.direccion} disabled={!canEdit} />
          </div>
          <div>
            <label className="label" htmlFor="estado">
              Estado
            </label>
            <select className="input" id="estado" name="estado" defaultValue={athlete.estado} disabled={!canEdit}>
              <option value="ACTIVO">Activo</option>
              <option value="INACTIVO">Inactivo</option>
            </select>
          </div>
          <div>
            <label className="label" htmlFor="proveedorSeguro">
              Proveedor seguro
            </label>
            <input
              className="input"
              id="proveedorSeguro"
              name="proveedorSeguro"
              defaultValue={athlete.proveedorSeguro ?? ""}
              disabled={!canEdit}
            />
          </div>
          <div className="md:col-span-2 flex justify-end">
            <button className="btn-primary" type="submit" disabled={!canEdit}>
              Guardar cambios
            </button>
          </div>
        </form>
      </div>
      <div className="card">
        <h4 className="text-base font-semibold text-slate-800">Historial de pagos</h4>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-slate-200 text-left text-xs uppercase text-slate-500">
              <tr>
                <th className="px-2 py-2">Tipo</th>
                <th className="px-2 py-2">Periodo</th>
                <th className="px-2 py-2">Monto</th>
                <th className="px-2 py-2">Método</th>
                <th className="px-2 py-2">Fecha</th>
              </tr>
            </thead>
            <tbody>
              {athlete.payments.map((payment) => (
                <tr key={payment.id} className="border-b border-slate-100">
                  <td className="px-2 py-3">{payment.tipo.toLowerCase()}</td>
                  <td className="px-2 py-3">{payment.periodo ?? "-"}</td>
                  <td className="px-2 py-3">RD$ {payment.monto}</td>
                  <td className="px-2 py-3">{payment.metodo.toLowerCase()}</td>
                  <td className="px-2 py-3">{payment.pagadoEn.toLocaleDateString("es-DO")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
