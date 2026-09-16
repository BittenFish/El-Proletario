"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "./Reveal";
import { ALUMINUM_SERIES } from "@/lib/business";
import { Ruler, Wrench, Tag, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function AluminumSeries() {
  const [active, setActive] = useState<string>(ALUMINUM_SERIES[0].id);
  const current = ALUMINUM_SERIES.find((s) => s.id === active) ?? ALUMINUM_SERIES[0];

  return (
    <section id="series" className="py-20 lg:py-28 bg-muted/30 relative overflow-hidden">
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Catálogo técnico
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Series de <span className="text-gradient-teal">aluminio</span> disponibles
          </h2>
          <p className="text-muted-foreground text-lg">
            Trabajamos con todos los sistemas de aluminio del mercado peruano.
            Elige la serie adecuada para tu proyecto según el uso y presupuesto.
          </p>
        </Reveal>

        {/* Tabs */}
        <Reveal delay={0.1} className="flex flex-wrap justify-center gap-2 mb-10">
          {ALUMINUM_SERIES.map((serie) => (
            <button
              key={serie.id}
              onClick={() => setActive(serie.id)}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm font-semibold border transition-all",
                active === serie.id
                  ? "bg-primary text-primary-foreground border-primary shadow-md"
                  : "bg-card border-border hover:border-primary/40 hover:text-primary"
              )}
            >
              {serie.name}
            </button>
          ))}
        </Reveal>

        {/* Detail card */}
        <Reveal delay={0.15}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-6 lg:gap-10 items-stretch"
            >
              {/* Visual */}
              <div className={cn("relative rounded-3xl overflow-hidden p-8 bg-gradient-to-br", current.color)}>
                <div className="absolute inset-0 bg-grid opacity-20" />
                <div className="relative h-full flex flex-col justify-between min-h-[280px]">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur text-white text-xs font-bold uppercase tracking-wider mb-4">
                      {current.use}
                    </span>
                    <h3 className="text-3xl lg:text-4xl font-bold text-white">
                      {current.name}
                    </h3>
                  </div>

                  {/* Visual SVG of profile */}
                  <svg viewBox="0 0 300 120" className="w-full max-w-md mt-6">
                    <defs>
                      <linearGradient id={`grad-${current.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
                        <stop offset="100%" stopColor="rgba(255,255,255,0.3)" />
                      </linearGradient>
                    </defs>
                    {/* Profile cross-section */}
                    <rect x="40" y="40" width="220" height="40" rx="4" fill={`url(#grad-${current.id})`} stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
                    <rect x="60" y="35" width="180" height="50" rx="3" fill="rgba(0,0,0,0.15)" />
                    {/* Frame detail */}
                    <line x1="40" y1="40" x2="260" y2="40" stroke="rgba(255,255,255,0.8)" strokeWidth="1" />
                    <line x1="40" y1="80" x2="260" y2="80" stroke="rgba(255,255,255,0.8)" strokeWidth="1" />
                    {/* Glass hint */}
                    <rect x="65" y="38" width="170" height="44" fill="rgba(255,255,255,0.15)" />
                  </svg>

                  <p className="text-white/90 text-sm mt-4 font-medium">
                    Sección transversal del perfil · {current.thickness}
                  </p>
                </div>
              </div>

              {/* Info */}
              <div className="flex flex-col gap-5">
                <p className="text-base text-muted-foreground leading-relaxed">
                  {current.description}
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  <SpecCard icon={Ruler} label="Espesor del perfil" value={current.thickness} />
                  <SpecCard icon={Wrench} label="Uso principal" value={current.use} />
                  <SpecCard icon={Tag} label="Disponibilidad" value="Inmediata" />
                  <SpecCard icon={Check} label="Soporte" value="Post-venta" />
                </div>

                <div>
                  <p className="text-sm font-semibold mb-3">Características</p>
                  <div className="grid grid-cols-2 gap-2">
                    {current.features.map((f) => (
                      <div key={f} className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Button asChild className="rounded-full group">
                    <a href="#contacto">
                      Cotizar esta serie
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="rounded-full">
                    <a href="#configurador">Armar mi mampara</a>
                  </Button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}

function SpecCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center gap-2 mb-1.5">
        <Icon className="w-4 h-4 text-primary" />
        <span className="text-xs uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
      </div>
      <p className="font-semibold">{value}</p>
    </div>
  );
}
