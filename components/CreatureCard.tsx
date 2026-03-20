import { EntityType } from "@/types/types";
import loadMediaPath from "@/utils/loadMediaPath";
import Link from "next/link";

const CreatureCard = ({ entity }: { entity: EntityType }) => {
  return (
    <Link
      href={`/codice/${entity.slug}`}
      className="group block rounded-md overflow-hidden border border-border bg-card shadow-card hover:border-gold-dim hover:shadow-glow transition-all duration-500"
    >
      {/* Image */}
      <div className="relative aspect-3/4 overflow-hidden">
        <img
          src={loadMediaPath(entity.portada?.url) || "/img/placeholder.png"}
          alt={entity.nombre}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-linear-to-t from-card via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="font-display text-xl tracking-wide uppercase text-foreground">
            {entity.nombre}
          </h3>
        </div>
      </div>

      <div className="p-5">
        <p className="font-body text-sm text-muted-foreground italic mb-4 line-clamp-2">
          {entity.descripcion}
        </p>

        <div className="flex border-t border-border">
          <div className="flex-1 py-3 pr-3 border-r border-border">
            <p className="font-display text-[10px] tracking-widest uppercase text-muted-foreground mb-1">
              Categoría
            </p>
            <p className="font-display text-xs text-gold">
              {entity.categorias
                .map((categoria) => categoria.nombre)
                .join("- ")}
            </p>
          </div>
          <div className="flex-1 py-3 px-3 border-r border-border">
            <p className="font-display text-[10px] tracking-widest uppercase text-muted-foreground mb-1">
              Clases
            </p>
            <p className="font-display text-xs text-gold">
              {entity.clases.map((clase) => clase.nombre).join("- ")}
            </p>
          </div>
          <div className="flex-1 py-3 pl-3">
            <p className="font-display text-[10px] tracking-widest uppercase text-muted-foreground mb-1">
              Interacción
            </p>
            <p className="font-body text-xs text-foreground">
              {entity.tipo_interaccion}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CreatureCard;
