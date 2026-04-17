"use client";
import { useEffect, useRef, useState } from "react";
import { Search, Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import type { EntitySearchItem } from "@/types/types";
import loadMediaPath from "@/utils/loadMediaPath";

const SEARCH_DEBOUNCE_MS = 350;
const MIN_QUERY_LENGTH = 2;
const MAX_RESULTS = 8;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [results, setResults] = useState<EntitySearchItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isResultsOpen, setIsResultsOpen] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  const cacheRef = useRef<Record<string, EntitySearchItem[]>>({});
  const searchContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedQuery(searchTerm.trim());
    }, SEARCH_DEBOUNCE_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [searchTerm]);

  useEffect(() => {
    const normalizedQuery = debouncedQuery.toLowerCase();

    if (normalizedQuery.length < MIN_QUERY_LENGTH) {
      return;
    }

    const abortController = new AbortController();

    const requestSearch = async () => {
      const cachedResults = cacheRef.current[normalizedQuery];
      if (cachedResults) {
        setResults(cachedResults);
        setSearchError(null);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setSearchError(null);

      try {
        const response = await fetch(
          `/api/entities/search?q=${encodeURIComponent(debouncedQuery)}&limit=${MAX_RESULTS}`,
          {
            signal: abortController.signal,
          },
        );

        if (!response.ok) {
          throw new Error("Search request failed");
        }

        const payload = (await response.json()) as {
          data?: EntitySearchItem[];
        };

        const nextResults = payload.data ?? [];
        cacheRef.current[normalizedQuery] = nextResults;
        setResults(nextResults);
      } catch (error: unknown) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }

        setResults([]);
        setSearchError("No fue posible completar la busqueda.");
      } finally {
        if (!abortController.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    void requestSearch();

    return () => {
      abortController.abort();
    };
  }, [debouncedQuery]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (!searchContainerRef.current) {
        return;
      }

      if (!searchContainerRef.current.contains(event.target as Node)) {
        setIsResultsOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, []);

  function resetSearchPanel() {
    setSearchTerm("");
    setDebouncedQuery("");
    setResults([]);
    setSearchError(null);
    setIsResultsOpen(false);
  }

  const shouldShowResultsPanel = isResultsOpen && searchTerm.trim().length > 0;

  function renderSearchContent() {
    if (searchTerm.trim().length < MIN_QUERY_LENGTH) {
      return (
        <p className="px-3 py-2 text-xs text-muted-foreground">
          Escribi al menos {MIN_QUERY_LENGTH} caracteres para buscar.
        </p>
      );
    }

    if (isLoading) {
      return (
        <p className="px-3 py-2 text-xs text-muted-foreground">
          Buscando entidades...
        </p>
      );
    }

    if (searchError) {
      return <p className="px-3 py-2 text-xs text-destructive">{searchError}</p>;
    }

    if (results.length === 0) {
      return (
        <p className="px-3 py-2 text-xs text-muted-foreground">
          No se encontraron entidades.
        </p>
      );
    }

    return (
      <ul className="max-h-72 overflow-y-auto py-1">
        {results.map((entity) => {
          const imagePath =
            entity.portada?.formats?.thumbnail?.url ?? entity.portada?.url;
          const imageSrc = imagePath
            ? loadMediaPath(imagePath)
            : "/img/placeholder.png";

          return (
            <li key={entity.id ?? entity.slug}>
              <Link
                href={`/codice/${entity.slug}`}
                className="flex items-center gap-3 px-3 py-2 hover:bg-secondary transition-colors"
                onClick={resetSearchPanel}
              >
                <Image
                  unoptimized
                  width={44}
                  height={44}
                  src={imageSrc}
                  alt={entity.nombre}
                  className="h-11 w-11 rounded-sm object-cover border border-border"
                />
                <div className="min-w-0">
                  <p className="font-display text-xs uppercase tracking-[0.08em] text-foreground truncate">
                    {entity.nombre}
                  </p>
                  <p className="font-body text-xs text-muted-foreground truncate">
                    {entity.subtitulo}
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }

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
          <div
            ref={searchContainerRef}
            className="hidden md:flex relative items-center gap-2 bg-secondary rounded-md px-3 py-1.5"
          >
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar en lo arcano..."
              value={searchTerm}
              onChange={(event) => {
                const nextValue = event.target.value;
                setSearchTerm(nextValue);
                setIsResultsOpen(true);

                if (nextValue.trim().length < MIN_QUERY_LENGTH) {
                  setResults([]);
                  setSearchError(null);
                  setIsLoading(false);
                }
              }}
              onFocus={() => setIsResultsOpen(true)}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setIsResultsOpen(false);
                }
              }}
              autoComplete="off"
              className="bg-transparent text-md text-foreground placeholder:text-muted-foreground focus:outline-none w-52 font-body"
            />

            {shouldShowResultsPanel && (
              <div className="absolute top-full left-0 right-0 mt-2 rounded-md border border-border bg-card shadow-card overflow-hidden">
                {renderSearchContent()}
              </div>
            )}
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
            Códice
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
