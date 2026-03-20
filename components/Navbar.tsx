"use client";
import { useState } from "react";
import { Search, Menu, X } from "lucide-react";
import Link from "next/link";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 flex items-center justify-between h-16">
        <Link
          href="/"
          className="font-display text-lg tracking-[0.2em] text-foreground uppercase"
        >
          ⌐⌐ Mitos y Leyendas
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/codice"
            className="font-display text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-gold transition-colors"
          >
            Códice
          </Link>
          <Link
            href="/codice/categorias"
            className="font-display text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-gold transition-colors"
          >
            Categorías
          </Link>
          <Link
            href="#contacto"
            className="font-display text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-gold transition-colors"
          >
            Contacto
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 bg-secondary rounded-md px-3 py-1.5">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar en lo arcano..."
              className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none w-40 font-body"
            />
          </div>
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-background border-t border-border px-4 py-4 flex flex-col gap-3">
          <Link
            href="/codice"
            className="font-display text-sm tracking-wider uppercase text-muted-foreground"
            onClick={() => setIsOpen(false)}
          >
            Codice
          </Link>
          <Link
            href="/codice/categorias"
            className="font-display text-sm tracking-wider uppercase text-muted-foreground"
            onClick={() => setIsOpen(false)}
          >
            Categorías
          </Link>
          <Link
            href="#contacto"
            className="font-display text-sm tracking-wider uppercase text-muted-foreground"
            onClick={() => setIsOpen(false)}
          >
            Contacto
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
