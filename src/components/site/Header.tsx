"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BUSINESS } from "@/lib/business";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { label: "Servicios", href: "#servicios" },
  { label: "Aluminios", href: "#series" },
  { label: "Vidrios", href: "#vidrios" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Configurador", href: "#configurador" },
  { label: "Zonas", href: "#zonas" },
  { label: "Blog", href: "#blog" },
  { label: "Contacto", href: "#contacto" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "py-2 bg-background/80 backdrop-blur-xl border-b border-border/60 shadow-sm"
          : "py-4 bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-2.5 group">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/30 blur-lg rounded-full" />
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-md">
              <Sparkles className="w-5 h-5 text-primary-foreground" strokeWidth={2.4} />
            </div>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-base font-bold tracking-tight">
              Vidrios y Aluminios
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-gradient-teal font-bold">
              "El Proletario"
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-lg transition-colors relative group"
            >
              {link.label}
              <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary group-hover:w-2/3 transition-all duration-300" />
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-2">
          <ThemeToggle />
          <a
            href={`tel:${BUSINESS.phoneRaw}`}
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            <Phone className="w-4 h-4" />
            {BUSINESS.phoneDisplay}
          </a>
          <Button asChild size="sm" className="rounded-full shadow-sm">
            <a href="#contacto">Cotizar gratis</a>
          </Button>
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-1">
          <ThemeToggle />
          <button
            aria-label="Abrir menú"
            className="p-2 -mr-2 rounded-lg hover:bg-muted/60 transition-colors"
            onClick={() => setOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 z-50 bg-background"
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <span className="text-base font-bold">
                Vidrios y Aluminios <span className="text-gradient-teal">"El Proletario"</span>
              </span>
              <button
                aria-label="Cerrar menú"
                className="p-2 -mr-2 rounded-lg hover:bg-muted/60 transition-colors"
                onClick={() => setOpen(false)}
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col p-4 gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="py-3 px-4 text-lg font-medium rounded-lg hover:bg-muted transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <Button asChild className="mt-4 rounded-full">
                <a href="#contacto" onClick={() => setOpen(false)}>
                  Cotizar gratis
                </a>
              </Button>
              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                className="mt-2 flex items-center justify-center gap-2 py-3 text-sm font-medium text-muted-foreground"
              >
                <Phone className="w-4 h-4" />
                {BUSINESS.phoneDisplay}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
