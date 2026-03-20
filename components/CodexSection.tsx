import { EntityType } from "@/types/types";
import CreatureCard from "./CreatureCard";

interface CodexSectionProps {
  entities?: EntityType[];
  title?: string;
  description?: string;
}

const CodexSection = ({ entities, title, description }: CodexSectionProps) => {
  if (!entities || entities.length === 0) {
    return (
      <section id="bestiario" className="py-24 container mx-auto px-4">
        Sin entidades a mostrar en esta categoría
      </section>
    );
  }

  return (
    <section id="bestiario" className="py-24 container mx-auto px-4">
      <div className="mb-4">
        <h2 className="font-display text-3xl md:text-4xl text-foreground tracking-wide uppercase">
          {title}
        </h2>
        <div className="w-16 h-0.5 bg-emerald-glow mt-4" />
      </div>
      <p className="font-body text-muted-foreground mb-12 max-w-2xl">
        {description}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {entities.map((entity) => (
          <CreatureCard key={entity.id} entity={entity} />
        ))}
      </div>
    </section>
  );
};

export default CodexSection;
