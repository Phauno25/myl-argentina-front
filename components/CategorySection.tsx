import { Category } from "@/types/types";
import loadMediaPath from "@/utils/loadMediaPath";
import Image from "next/image";
import Link from "next/link";

interface CategorySectionProps {
  title?: string;
  description?: string;
  categories?: Category[];
}

const CategorySection = ({ title,description, categories = [] }: CategorySectionProps) => {
  return (
    <section id="categorias" className="py-24 container mx-auto px-4">
      <div className="mb-12">
        <h2 className="font-display text-3xl md:text-4xl text-foreground tracking-wide uppercase">
          {title}
        </h2>
        <div className="w-16 h-0.5 bg-emerald-glow mt-4" />
      </div>
      <p className="font-body text-muted-foreground mb-12 max-w-2xl">
        {description}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category) => (
          <Link
            href={`/codice/categorias/${category.slug}`}
            key={category.nombre}
            className="cursor-pointer group flex items-center gap-4 p-5 rounded-md border border-border bg-card hover:border-gold-dim hover:shadow-glow transition-all duration-300 text-left"
          >
            <div className="p-3 rounded-md bg-secondary">
              <Image
                unoptimized
                src={loadMediaPath(category.thumbnail?.url) || ""}
                alt={category.nombre}
                width={64}
                height={64}
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-display text-sm tracking-widest uppercase text-foreground group-hover:text-gold transition-colors">
                  {category.nombre}
                </h3>
              </div>
              <p className="text-sm text-muted-foreground font-body">
                {category.descripcion}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
