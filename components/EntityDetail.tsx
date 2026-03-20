"use client";
import { AlertTriangle, Flame, MapPin, Bookmark } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { EntityType } from "@/types/types";
import Link from "next/link";
import loadMediaPath from "@/utils/loadMediaPath";
import { RichText } from "./atoms/RichText";
import Image from "next/image";

const EntityDetail = ({ entity }: { entity: EntityType }) => {
  if (!entity) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-2xl text-foreground mb-4">
            Criatura no encontrada
          </h1>
          <Link
            href="/"
            className="text-gold font-display text-sm uppercase tracking-wider hover:underline"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  /*   const related = creatures.filter((c) => c.id !== creature.id).slice(0, 2);
  const imgSrc = imageMap[creature.image]; */

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Breadcrumb */}
      <div className="container mx-auto px-4 pt-24 pb-4">
        <div className="flex items-center gap-2 text-sm font-body">
          <Link
            href="/"
            className="text-muted-foreground hover:text-gold transition-colors"
          >
            Inicio
          </Link>
          <span className="text-muted-foreground">/</span>
          <Link
            href="/codice"
            className="text-muted-foreground hover:text-gold transition-colors"
          >
            Códice
          </Link>
          <span className="text-muted-foreground">/</span>
          <span className="text-gold">{entity.nombre}</span>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            {/* Hero image */}
            <div className="relative rounded-md overflow-hidden mb-8 aspect-video">
              <img
                src={
                  loadMediaPath(entity.portada?.url) || "/img/placeholder.png"
                }
                alt={entity.nombre}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <h1 className="font-display text-4xl md:text-5xl text-foreground uppercase tracking-wide">
                  {entity.nombre}
                </h1>
                <p className="font-body text-lg text-gold italic mt-2">
                  {entity.subtitulo}
                </p>
              </div>
            </div>

            {/* Tags */}
            {entity.categorias?.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-8">
                {entity.categorias.map((tag) => (
                  <span
                    key={tag.nombre}
                    className="font-display text-xs tracking-widest uppercase px-3 py-1 border border-border rounded-sm text-muted-foreground"
                  >
                    {tag.nombre}
                  </span>
                ))}
                {entity.clases?.length > 0 &&
                  entity.clases.map((tag) => (
                    <span
                      key={tag.nombre}
                      className="font-display text-xs tracking-widest uppercase px-3 py-1 border border-border rounded-sm text-muted-foreground"
                    >
                      {tag.nombre}
                    </span>
                  ))}
              </div>
            )}

            {/* Description */}
            <div className="font-body text-lg leading-relaxed text-foreground space-y-4">
              {/*  <span className="font-display text-4xl text-gold float-left mr-2 leading-none mt-1">
                {entity.contenido_principal[0].children[0].text.slice(0,1)}
              </span> */}
              <RichText text={entity.contenido_principal} />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Attributes card */}
            <div className="rounded-md border border-border bg-card p-6">
              <div className="flex items-center gap-2 mb-6">
                <AlertTriangle className="w-4 h-4 text-gold" />
                <h3 className="font-display text-sm tracking-[0.15em] uppercase text-gold">
                  Atributos de la entidad
                </h3>
              </div>

              <div className="space-y-5">
                <div>
                  <p className="font-display text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-2">
                    Tipo de interacción
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {entity.tipo_interaccion}
                  </div>
                </div>

                <div>
                  <p className="font-display text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-1">
                    Origen
                  </p>
                  <p className="font-body text-foreground font-semibold">
                    {entity.origen}
                  </p>
                </div>

                <div>
                  <p className="font-display text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-1">
                    Región
                  </p>
                  <p className="font-body text-foreground font-semibold">
                    {entity.regiones &&
                      entity.regiones.map((region) => region.nombre).join(", ")}
                  </p>
                </div>

                <div>
                  <p className="font-display text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> Hábitat Predilecto
                  </p>
                  <p className="font-body text-foreground text-sm">
                    {entity.habitat_predilecto}
                  </p>
                </div>
              </div>

              <button className="w-full mt-6 flex items-center justify-center gap-2 font-display text-xs tracking-widest uppercase py-3 border border-gold-dim text-gold hover:bg-gold hover:text-accent-foreground transition-all duration-300">
                <Bookmark className="w-4 h-4" />
                Guardar en el Códice
              </button>
            </div>

            {/* Fun fact */}
            <div className="rounded-md border border-border bg-surface-elevated p-6">
              <div className="flex items-center gap-2 mb-3">
                <Flame className="w-4 h-4 text-gold" />
                <h3 className="font-display text-sm text-gold">
                  ¿Sabías que...?
                </h3>
              </div>
              <p className="font-body text-sm text-muted-foreground leading-relaxed italic">
                {entity.trivia}
              </p>
            </div>

            {/* Related */}
            <div>
              <h3 className="font-display text-sm tracking-[0.15em] uppercase text-foreground mb-4">
                Archivos Relacionadas
              </h3>
              <div className="space-y-3">
                {entity.entidades_relacionadas?.map((relatedEntity) => (
                  <Link
                    key={relatedEntity.slug}
                    href={`/codice/${relatedEntity.slug}`}
                    className="flex items-center gap-3 p-3 rounded-md border border-border bg-card hover:border-gold-dim transition-colors"
                  >
                    <Image
                      unoptimized
                      width={48}
                      height={48}
                      src={loadMediaPath(
                        relatedEntity.portada?.formats.thumbnail.url,
                      )}
                      alt={relatedEntity.nombre}
                      className=" rounded-sm object-cover"
                    />
                    <div>
                      <p className="font-display text-sm text-foreground">
                        {relatedEntity.nombre}
                      </p>
                      <p className="font-body text-xs text-muted-foreground">
                        {relatedEntity.subtitulo}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default EntityDetail;
