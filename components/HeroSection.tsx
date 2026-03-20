import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-end justify-start overflow-hidden">
      <div className="absolute inset-0">
        <img src="/img/hero-bg.jpg" alt="Pampa nocturna con niebla verde" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-r from-background/80 to-transparent" />
      </div>

      <div className="relative container mx-auto px-4 pb-24 md:pb-32">
        <p className="font-display text-xs tracking-[0.3em] uppercase text-gold mb-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Enciclopedia del Folklore Argentino
        </p>
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-foreground leading-tight mb-6 animate-fade-in" style={{ animationDelay: "0.4s" }}>
          Mitos y Leyendas<br />
          <span className="text-gold">de Argentina</span>
        </h1>
        <p className="font-body text-lg md:text-xl text-muted-foreground max-w-xl mb-8 animate-fade-in italic" style={{ animationDelay: "0.6s" }}>
          Un compendio de las criaturas, espíritus y maldiciones que habitan en las sombras de nuestra tierra. Adéntrate en lo desconocido.
        </p>
        <Link
          href="/codice"
          className="inline-block font-display text-sm tracking-[0.15em] uppercase px-8 py-3 border border-gold-dim text-gold hover:bg-gold hover:text-accent-foreground transition-all duration-300 animate-fade-in"
          style={{ animationDelay: "0.8s" }}
        >
          Explorar el Códice
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
