import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser, canEditPayments } from "@/lib/auth";
import { getCurrentPeriod } from "@/lib/finance";

export default async function NewPaymentPage({
  searchParams
}: {
  searchParams: { error?: string; success?: string; athleteId?: string };
}) {
  const user = await requireUser();
  const athletes = await prisma.athlete.findMany({ orderBy: { nombreCompleto: "asc" } });
  const canEdit = canEditPayments(user.rol);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Registrar pago</h2>
          <p className="text-sm text-slate-500">Inscripción, mensualidad y uniformes</p>
        </div>
        <Link href="/payments" className="btn-secondary">
          Volver
        </Link>
      </div>
      {!canEdit ? (
        <div className="rounded border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
          Tu rol no permite registrar pagos.
        </div>
      ) : null}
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
      <form className="card grid gap-4 md:grid-cols-2" action="/api/payments" method="post">
        <div className="md:col-span-2">
          <label className="label" htmlFor="athleteId">
            Atleta *
          </label>
          <select
            className="input"
            id="athleteId"
            name="athleteId"
            required
            defaultValue={searchParams.athleteId}
            disabled={!canEdit}
          >
            <option value="">Seleccionar atleta</option>
            {athletes.map((athlete) => (
              <option key={athlete.id} value={athlete.id}>
                {athlete.nombreCompleto}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="tipo">
            Tipo de pago *
          </label>
          <select className="input" id="tipo" name="tipo" required disabled={!canEdit}>
            <option value="INSCRIPCION">Inscripción (RD$500)</option>
            <option value="MENSUALIDAD">Mensualidad (RD$500)</option>
            <option value="UNIFORME_COMPLETO">Uniforme completo (RD$1400)</option>
            <option value="CHAQUETA">Chaqueta (RD$700)</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="periodo">
            Periodo (YYYY-MM)
          </label>
          <input
            className="input"
            id="periodo"
            name="periodo"
            placeholder={getCurrentPeriod()}
            defaultValue={getCurrentPeriod()}
            disabled={!canEdit}
          />
          <p className="text-xs text-slate-500">Solo para mensualidad</p>
        </div>
        <div>
          <label className="label" htmlFor="metodo">
            Método *
          </label>
          <select className="input" id="metodo" name="metodo" required disabled={!canEdit}>
            <option value="EFECTIVO">Efectivo</option>
            <option value="TRANSFERENCIA">Transferencia</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="referencia">
            Referencia
          </label>
          <input className="input" id="referencia" name="referencia" disabled={!canEdit} />
        </div>
        <div className="md:col-span-2">
          <label className="label" htmlFor="notas">
            Notas
          </label>
          <textarea className="input" id="notas" name="notas" rows={3} disabled={!canEdit} />
        </div>
        <div className="md:col-span-2 flex justify-end">
          <button className="btn-primary" type="submit" disabled={!canEdit}>
            Guardar pago
          </button>
        </div>
      </form>
    </div>
  );
}
