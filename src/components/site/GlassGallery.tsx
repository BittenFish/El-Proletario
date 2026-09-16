"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "./Reveal";
import { GLASS_GALLERY } from "@/lib/business";
import { Sun, EyeOff, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function GlassGallery() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string>(GLASS_GALLERY[0].id);

  const current = GLASS_GALLERY.find((g) => g.id === selected) ?? GLASS_GALLERY[0];

  return (
    <section id="vidrios" className="py-20 lg:py-28 relative">
      <div className="container mx-auto px-4">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Tipos de vidrio
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Vidrios para <span className="text-gradient-teal">cada necesidad</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Pasa el cursor sobre cada vidrio para ver el efecto. Selecciona uno
            para conocer sus características y usos recomendados.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Interactive samples */}
          <Reveal>
            <div className="grid grid-cols-2 gap-4">
              {GLASS_GALLERY.map((glass) => (
                <motion.button
                  key={glass.id}
                  onMouseEnter={() => setHovered(glass.id)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => setSelected(glass.id)}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  className={cn(
                    "relative aspect-[4/3] rounded-2xl overflow-hidden border-2 transition-all",
                    selected === glass.id
                      ? "border-primary shadow-xl scale-[1.02]"
                      : "border-border hover:border-primary/40"
                  )}
                  style={{ background: glass.color }}
                  aria-label={`Ver detalles de ${glass.name}`}
                >
                  {/* Glass pattern overlay */}
                  <GlassPattern pattern={glass.pattern} active={hovered === glass.id} />

                  {/* Light reflection that moves on hover */}
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.4) 50%, transparent 70%)",
                    }}
                    animate={hovered === glass.id ? {
                      backgroundPosition: ["0% 0%", "200% 0%"],
                    } : { backgroundPosition: "0% 0%" }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                  />

                  {/* Label */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent text-white">
                    <p className="font-semibold text-sm">{glass.name}</p>
                  </div>

                  {/* Selected check */}
                  {selected === glass.id && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-3 right-3 w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </motion.div>
                  )}
                </motion.button>
              ))}
            </div>
          </Reveal>

          {/* Detail panel */}
          <Reveal delay={0.1}>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="rounded-3xl border border-border bg-card p-6 lg:p-8 shadow-sm"
              >
                <h3 className="text-2xl lg:text-3xl font-bold mb-3">
                  {current.name}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {current.description}
                </p>

                {/* Espesores disponibles */}
                <div className="mb-6">
                  <p className="text-sm font-semibold mb-3">Espesores disponibles</p>
                  <div className="flex flex-wrap gap-2">
                    {current.espesores.map((esp) => (
                      <span
                        key={esp}
                        className="px-3 py-1.5 rounded-lg bg-accent/15 text-accent-foreground text-xs font-bold"
                      >
                        {esp}
                      </span>
                    ))}
                  </div>
                  <div className="mt-2 space-y-1">
                    {current.variants.map((variant) => (
                      <p key={variant} className="text-xs text-muted-foreground flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-primary" />
                        {variant}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Ratings */}
                <div className="space-y-3 mb-6">
                  <RatingBar icon={EyeOff} label="Privacidad" value={current.privacy} />
                  <RatingBar icon={Sun} label="Paso de luz" value={current.light} />
                </div>

                {/* Uses */}
                <div className="mb-6">
                  <p className="text-sm font-semibold mb-3">Usos recomendados</p>
                  <div className="flex flex-wrap gap-2">
                    {current.uses.map((use) => (
                      <span
                        key={use}
                        className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium"
                      >
                        {use}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button asChild className="rounded-full group">
                    <a href="#contacto">
                      Cotizar este vidrio
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="rounded-full">
                    <a href="#comparador">Comparar vidrios</a>
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function RatingBar({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Icon className="w-4 h-4 text-primary" />
          {label}
        </div>
        <span className="text-xs text-muted-foreground">{value}/5</span>
      </div>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className={cn(
              "h-2 flex-1 rounded-full transition-colors",
              i <= value ? "bg-primary" : "bg-muted"
            )}
          />
        ))}
      </div>
    </div>
  );
}

function GlassPattern({
  pattern,
  active,
}: {
  pattern: string;
  active: boolean;
}) {
  if (pattern === "cathedral") {
    return (
      <svg className="absolute inset-0 w-full h-full opacity-60" preserveAspectRatio="none">
        <defs>
          <pattern id="cathedral-pat" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M0,20 Q10,5 20,20 T40,20" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
            <path d="M0,30 Q10,15 20,30 T40,30" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cathedral-pat)" />
      </svg>
    );
  }
  if (pattern === "reflective") {
    return (
      <svg className="absolute inset-0 w-full h-full opacity-70" preserveAspectRatio="none">
        <defs>
          <linearGradient id="refl-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.6)" />
            <stop offset="50%" stopColor="rgba(150,200,220,0.4)" />
            <stop offset="100%" stopColor="rgba(100,150,180,0.6)" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#refl-grad)" />
        <motion.rect
          x="0" y="0" width="100%" height="100%"
          fill="rgba(255,255,255,0.3)"
          animate={active ? { x: ["-100%", "100%"] } : { x: "-100%" }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          style={{ transform: "skewX(-20deg)" }}
        />
      </svg>
    );
  }
  if (pattern === "color") {
    return (
      <svg className="absolute inset-0 w-full h-full opacity-50" preserveAspectRatio="none">
        <defs>
          <pattern id="color-pat" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
            <circle cx="30" cy="30" r="20" fill="rgba(200,150,80,0.3)" />
            <circle cx="0" cy="0" r="15" fill="rgba(180,120,60,0.3)" />
            <circle cx="60" cy="60" r="15" fill="rgba(180,120,60,0.3)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#color-pat)" />
      </svg>
    );
  }
  if (pattern === "acid") {
    return (
      <div className="absolute inset-0 opacity-60">
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4) 0%, transparent 50%), radial-gradient(circle at 70% 70%, rgba(200,200,200,0.3) 0%, transparent 50%)",
            filter: "blur(2px)",
          }}
        />
      </div>
    );
  }
  // clear (incoloro) - just a subtle reflection
  return (
    <div className="absolute inset-0 opacity-30">
      <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/20" />
    </div>
  );
}
