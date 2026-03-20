import CodexSection from "@/components/CodexSection";
import CategorySection from "@/components/CategorySection";
import ContactSection from "@/components/ContactSection";
import HeroSection from "@/components/HeroSection";
import { getCategories, getEnttiesHighligted } from "@/services";

export default async function Home() {
  const categories = await getCategories();
  const highlighted = await getEnttiesHighligted();

  return (
    <div className="min-h-screen bg-background w-full">
      <HeroSection />
      <CategorySection title="Categorías Principales" categories={categories} />
      <CodexSection
        entities={highlighted}
        title="Bestiario destacado"
        description="Las criaturas más emblemáticas del folklore argentino. Cada entidad
        posee sus propias características, debilidades y regiones donde han sido
        avistadas."
      />
      <ContactSection />
    </div>
  );
}
