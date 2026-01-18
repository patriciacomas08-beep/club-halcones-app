import { prisma } from "@/lib/prisma";
import { requireUser, canEditPayments } from "@/lib/auth";

export default async function UniformsPage() {
  const user = await requireUser();
  const uniforms = await prisma.uniform.findMany({
    include: { athlete: true },
    orderBy: { createdAt: "desc" }
  });
  const canEdit = canEditPayments(user.rol);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Uniformes</h2>
        <p className="text-sm text-slate-500">Solicitudes, pagos y entregas pendientes</p>
      </div>
      {!canEdit ? (
        <div className="rounded border border-amber-200 bg-amber-50 p-3 text-sm text-amber-700">
          Tu rol es de solo lectura en uniformes.
        </div>
      ) : null}
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-200 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-2 py-2">Atleta</th>
              <th className="px-2 py-2">Item</th>
              <th className="px-2 py-2">Talla</th>
              <th className="px-2 py-2">Estado</th>
              <th className="px-2 py-2">Acción</th>
            </tr>
          </thead>
          <tbody>
            {uniforms.map((uniform) => (
              <tr key={uniform.id} className="border-b border-slate-100">
                <td className="px-2 py-3 font-medium text-slate-800">{uniform.athlete.nombreCompleto}</td>
                <td className="px-2 py-3">{uniform.item.toLowerCase()}</td>
                <td className="px-2 py-3">{uniform.talla ?? "-"}</td>
                <td className="px-2 py-3">{uniform.estado.toLowerCase()}</td>
                <td className="px-2 py-3">
                  <form className="flex gap-2" action="/api/uniforms" method="post">
                    <input type="hidden" name="id" value={uniform.id} />
                    <select className="input" name="estado" defaultValue={uniform.estado} disabled={!canEdit}>
                      <option value="SOLICITADO">Solicitado</option>
                      <option value="PAGADO">Pagado</option>
                      <option value="ENTREGADO">Entregado</option>
                    </select>
                    <button className="btn-secondary" type="submit" disabled={!canEdit}>
                      Actualizar
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
