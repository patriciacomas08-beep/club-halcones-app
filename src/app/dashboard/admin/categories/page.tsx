import { SectionCard } from "@/components/SectionCard";

const categories = [
  { name: "Infantil", ageRange: "6-9" },
  { name: "Juvenil", ageRange: "10-13" },
  { name: "Cadete", ageRange: "14-16" },
];

export default function CategoriesPage() {
  return (
    <section className="space-y-6">
      <SectionCard
        title="Categorías"
        description="Gestiona categorías por rango de edad y disciplina."
      />
      <SectionCard title="Categorías activas">
        <div className="space-y-3">
          {categories.map((category) => (
            <div
              key={category.name}
              className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm"
            >
              <span>{category.name}</span>
              <span className="text-xs text-slate-500">
                Rango: {category.ageRange} años
              </span>
            </div>
          ))}
        </div>
      </SectionCard>
    </section>
  );
}
