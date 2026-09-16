"use client";

import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { GLASS_GALLERY } from "@/lib/business";
import { EyeOff, Sun, Shield, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const COMPARISON_ROWS = [
  { icon: EyeOff, label: "Privacidad", key: "privacy" as const },
  { icon: Sun, label: "Paso de luz natural", key: "light" as const },
];

const USE_CASES = [
  { use: "Baños", recommended: ["catedral", "color"] },
  { use: "Fachadas", recommended: ["reflejante", "color"] },
  { use: "Ventanas residenciales", recommended: ["incoloro", "reflejante"] },
  { use: "Divisiones de oficina", recommended: ["catedral", "reflejante"] },
  { use: "Puertas principales", recommended: ["color", "reflejante"] },
  { use: "Vitrinas / muebles", recommended: ["incoloro"] },
];

export function GlassComparator() {
  return (
    <section id="comparador" className="py-20 lg:py-28 bg-muted/30 relative">
      <div className="container mx-auto px-4">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Comparador
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Compara y elige el <span className="text-gradient-teal">vidrio ideal</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Una guía rápida para que sepas qué vidrio te conviene según privacidad
            y paso de luz. Y debajo, para qué uso es mejor cada uno.
          </p>
        </Reveal>

        {/* Comparison table */}
        <Reveal delay={0.1}>
          <div className="max-w-5xl mx-auto rounded-3xl border border-border bg-card overflow-hidden shadow-sm">
            {/* Header */}
            <div className="grid grid-cols-5 gap-2 p-5 bg-muted/50 border-b border-border">
              <div className="text-sm font-semibold text-muted-foreground self-center">
                Característica
              </div>
              {GLASS_GALLERY.map((glass) => (
                <div key={glass.id} className="text-center">
                  <div
                    className="w-12 h-12 rounded-xl mx-auto mb-2 border border-border"
                    style={{ background: glass.color }}
                  />
                  <p className="text-sm font-bold">{glass.name}</p>
                </div>
              ))}
            </div>

            {/* Rows */}
            {COMPARISON_ROWS.map((row, idx) => (
              <div
                key={row.key}
                className={cn(
                  "grid grid-cols-5 gap-2 p-5 items-center",
                  idx % 2 === 0 ? "bg-card" : "bg-muted/20"
                )}
              >
                <div className="flex items-center gap-2 text-sm font-medium">
                  <row.icon className="w-4 h-4 text-primary" />
                  {row.label}
                </div>
                {GLASS_GALLERY.map((glass) => (
                  <div key={glass.id} className="flex justify-center">
                    <RatingDots value={glass[row.key]} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Reveal>

        {/* Use cases */}
        <Reveal delay={0.2}>
          <div className="max-w-5xl mx-auto mt-10">
            <h3 className="text-xl font-bold mb-5 text-center">
              ¿Qué vidrio usar para cada caso?
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {USE_CASES.map((useCase) => (
                <motion.div
                  key={useCase.use}
                  whileHover={{ y: -2 }}
                  className="rounded-xl border border-border bg-card p-4"
                >
                  <p className="font-semibold text-sm mb-2 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-primary" />
                    {useCase.use}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {useCase.recommended.map((id) => {
                      const g = GLASS_GALLERY.find((x) => x.id === id);
                      return (
                        <span
                          key={id}
                          className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium"
                        >
                          {g?.name}
                        </span>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Recommendation note */}
        <Reveal delay={0.25}>
          <div className="max-w-3xl mx-auto mt-10 p-6 rounded-2xl bg-primary/5 border border-primary/20 flex gap-4 items-start">
            <Sparkles className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold mb-1">¿No sabes cuál elegir?</p>
              <p className="text-sm text-muted-foreground">
                En Huaraz recomendamos vidrio reflejante para fachadas con mucha
                exposición al sol, catedral para baños donde necesitas privacidad
                con luz natural, e incoloro cuando buscas máxima visibilidad. Te
                asesoramos sin costo en la visita técnica gratuita.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function RatingDots({ value }: { value: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className={cn(
            "w-2 h-2 rounded-full",
            i <= value ? "bg-primary" : "bg-muted-foreground/20"
          )}
        />
      ))}
    </div>
  );
}
