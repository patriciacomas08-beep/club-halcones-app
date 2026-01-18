import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser, canManageAthletes } from "@/lib/auth";

export default async function AthletesPage({
  searchParams
}: {
  searchParams: { q?: string; estado?: string; disciplina?: string };
}) {
  const user = await requireUser();
  const query = searchParams.q?.trim();
  const estado = searchParams.estado;
  const disciplina = searchParams.disciplina;

  const disciplines = await prisma.discipline.findMany({ orderBy: { nombre: "asc" } });

  const athletes = await prisma.athlete.findMany({
    where: {
      AND: [
        query
          ? {
              OR: [
                { nombreCompleto: { contains: query, mode: "insensitive" } },
                { cedula: { contains: query, mode: "insensitive" } },
                { telefono: { contains: query, mode: "insensitive" } }
              ]
            }
          : {},
        estado && estado !== "todos" ? { estado: estado === "activo" ? "ACTIVO" : "INACTIVO" } : {},
        disciplina && disciplina !== "todas"
          ? {
              disciplines: {
                some: {
                  disciplineId: disciplina
                }
              }
            }
          : {}
      ]
    },
    include: {
      disciplines: { include: { discipline: true } }
    },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-semibold">Atletas</h2>
          <p className="text-sm text-slate-500">Registro y estado de atletas activos</p>
        </div>
        {canManageAthletes(user.rol) ? (
          <Link className="btn-primary" href="/athletes/new">
            Nuevo atleta
          </Link>
        ) : null}
      </div>
      <form className="card grid gap-4 md:grid-cols-3">
        <div>
          <label className="label" htmlFor="q">
            Buscar
          </label>
          <input className="input" id="q" name="q" placeholder="Nombre, cédula o teléfono" defaultValue={query} />
        </div>
        <div>
          <label className="label" htmlFor="disciplina">
            Disciplina
          </label>
          <select className="input" id="disciplina" name="disciplina" defaultValue={disciplina ?? "todas"}>
            <option value="todas">Todas</option>
            {disciplines.map((item) => (
              <option key={item.id} value={item.id}>
                {item.nombre}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="estado">
            Estado
          </label>
          <select className="input" id="estado" name="estado" defaultValue={estado ?? "todos"}>
            <option value="todos">Todos</option>
            <option value="activo">Activo</option>
            <option value="inactivo">Inactivo</option>
          </select>
        </div>
        <div className="md:col-span-3">
          <button className="btn-secondary" type="submit">
            Filtrar
          </button>
        </div>
      </form>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-200 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-2 py-2">Nombre</th>
              <th className="px-2 py-2">Cédula</th>
              <th className="px-2 py-2">Teléfono</th>
              <th className="px-2 py-2">Disciplina</th>
              <th className="px-2 py-2">Estado</th>
              <th className="px-2 py-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {athletes.map((athlete) => (
              <tr key={athlete.id} className="border-b border-slate-100">
                <td className="px-2 py-3 font-medium text-slate-800">{athlete.nombreCompleto}</td>
                <td className="px-2 py-3">{athlete.cedula}</td>
                <td className="px-2 py-3">{athlete.telefono}</td>
                <td className="px-2 py-3">
                  {athlete.disciplines.map((item) => item.discipline.nombre).join(", ")}
                </td>
                <td className="px-2 py-3">
                  <span
                    className={`badge ${
                      athlete.estado === "ACTIVO" ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {athlete.estado === "ACTIVO" ? "Activo" : "Inactivo"}
                  </span>
                </td>
                <td className="px-2 py-3">
                  <Link className="text-halcones-blue hover:underline" href={`/athletes/${athlete.id}`}>
                    Ver detalle
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
