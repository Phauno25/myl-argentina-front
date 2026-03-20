const Footer = () => {
  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-4 text-center">
        <p className="font-display text-xl tracking-[0.2em] uppercase text-accent">
          ⌐⌐ Mitos y Leyendas de Argentina
        </p>
        <p className="font-body text-lg text-accent mt-2 italic">
          Creado por{" "}
          <a
            href="https://www.instagram.com/tinchoeze14/"
            target="_blank"
            rel="noopener noreferer"
          >
            Martin Flores
          </a>{" "}
          — 2026
        </p>
        <br />

        <p className="font-body text-xs text-muted-foreground mt-2 italic">
          Desarrollado por Pablo Coronel
        </p>
      </div>
    </footer>
  );
};

export default Footer;
