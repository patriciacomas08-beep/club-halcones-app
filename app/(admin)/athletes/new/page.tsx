import { prisma } from "@/lib/prisma";
import { requireUser, canManageAthletes } from "@/lib/auth";
import Link from "next/link";

export default async function NewAthletePage({
  searchParams
}: {
  searchParams: { error?: string; success?: string };
}) {
  const user = await requireUser();
  const disciplines = await prisma.discipline.findMany({ orderBy: { nombre: "asc" } });
  const canEdit = canManageAthletes(user.rol);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Nuevo atleta</h2>
          <p className="text-sm text-slate-500">Registro básico y disciplinas</p>
        </div>
        <Link href="/athletes" className="btn-secondary">
          Volver
        </Link>
      </div>
      {!canEdit ? (
        <div className="rounded border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
          Tu rol solo tiene acceso de lectura. Solicita permisos a administración.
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
      <form
        className="card grid gap-4 md:grid-cols-2"
        action="/api/athletes"
        method="post"
        encType="multipart/form-data"
      >
        <div className="md:col-span-2">
          <label className="label" htmlFor="nombreCompleto">
            Nombre completo *
          </label>
          <input className="input" id="nombreCompleto" name="nombreCompleto" required disabled={!canEdit} />
        </div>
        <div>
          <label className="label" htmlFor="cedula">
            Cédula *
          </label>
          <input className="input" id="cedula" name="cedula" required disabled={!canEdit} />
        </div>
        <div>
          <label className="label" htmlFor="telefono">
            Teléfono *
          </label>
          <input className="input" id="telefono" name="telefono" required disabled={!canEdit} />
        </div>
        <div className="md:col-span-2">
          <label className="label" htmlFor="direccion">
            Dirección *
          </label>
          <input className="input" id="direccion" name="direccion" required disabled={!canEdit} />
        </div>
        <div>
          <label className="label" htmlFor="nombreResponsable">
            Nombre responsable
          </label>
          <input className="input" id="nombreResponsable" name="nombreResponsable" disabled={!canEdit} />
        </div>
        <div>
          <label className="label" htmlFor="telefonoResponsable">
            Teléfono responsable
          </label>
          <input className="input" id="telefonoResponsable" name="telefonoResponsable" disabled={!canEdit} />
        </div>
        <div>
          <label className="label" htmlFor="tieneSeguroMedico">
            Seguro médico
          </label>
          <select className="input" id="tieneSeguroMedico" name="tieneSeguroMedico" disabled={!canEdit}>
            <option value="no">No</option>
            <option value="si">Sí</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="proveedorSeguro">
            Proveedor seguro
          </label>
          <input className="input" id="proveedorSeguro" name="proveedorSeguro" disabled={!canEdit} />
        </div>
        <div>
          <label className="label" htmlFor="estado">
            Estado
          </label>
          <select className="input" id="estado" name="estado" disabled={!canEdit}>
            <option value="ACTIVO">Activo</option>
            <option value="INACTIVO">Inactivo</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="foto">
            Foto 2x2
          </label>
          <input className="input" id="foto" name="foto" type="file" accept="image/*" disabled={!canEdit} />
        </div>
        <div className="md:col-span-2">
          <label className="label">Disciplinas</label>
          <div className="grid gap-2 sm:grid-cols-2">
            {disciplines.map((discipline) => (
              <label key={discipline.id} className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="disciplines" value={discipline.id} disabled={!canEdit} />
                {discipline.nombre}
              </label>
            ))}
          </div>
        </div>
        <div className="md:col-span-2 flex justify-end">
          <button className="btn-primary" type="submit" disabled={!canEdit}>
            Guardar atleta
          </button>
        </div>
      </form>
    </div>
  );
}
