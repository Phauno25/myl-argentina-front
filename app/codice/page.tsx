import CategorySection from "@/components/CategorySection";
import { getCategories } from "@/services";

export default async function Page() {
  const categories = await getCategories();

  return (
    <div className="min-h-screen bg-background w-full">
      <CategorySection
        title="Categorías del códice"
        description="Explora las diversas categorías que componen el códice, cada una agrupando entidades con características y leyendas similares. Desde criaturas míticas hasta fenómenos sobrenaturales, descubre la riqueza del folklore argentino a través de estas categorías."
        categories={categories}
      />
    </div>
  );
}
