import CodexSection from "@/components/CodexSection";
import { getCategoryBySlug } from "@/services";
import type { PageProps } from "@/types/types";

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    return <div>Categoría no encontrada</div>;
  }
  if (category.entidades?.length === 0) {
    return (
      <div>No se han encontrado entidades pertenecientes a esta categoría</div>
    );
  }
  return (
    category && (
      <div className="min-h-screen bg-background w-full">
        {
          <CodexSection
            title={category.nombre}
            entities={category.entidades}
            description={category.descripcion}
          />
        }
      </div>
    )
  );
}
