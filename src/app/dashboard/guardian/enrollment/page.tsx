import { SectionCard } from "@/components/SectionCard";

export default function EnrollmentPage() {
  return (
    <section className="space-y-6">
      <SectionCard
        title="Inscripción / Reinscripción"
        description="Formulario para registrar atletas y solicitar reinscripción anual."
      />
      <SectionCard title="Solicitud rápida">
        <form className="grid gap-4 md:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">
            Nombre del atleta
            <input
              type="text"
              placeholder="Ej. Sofía Gómez"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2"
            />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Disciplina
            <select className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2">
              <option>Baloncesto</option>
              <option>Volleyball</option>
              <option>Fútbol</option>
              <option>Batón Ballet</option>
              <option>Arte</option>
              <option>Tenis</option>
              <option>Gimnasia</option>
            </select>
          </label>
          <label className="text-sm font-medium text-slate-700">
            Categoría
            <input
              type="text"
              placeholder="Infantil"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2"
            />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Grupo preferido
            <input
              type="text"
              placeholder="Halcones Sub-12"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2"
            />
          </label>
          <div className="md:col-span-2">
            <button
              type="button"
              className="rounded-xl bg-halcon px-4 py-2 text-sm font-semibold text-white"
            >
              Enviar solicitud
            </button>
          </div>
        </form>
      </SectionCard>
    </section>
  );
}
