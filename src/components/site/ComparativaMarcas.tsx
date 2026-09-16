"use client";

import { motion } from "framer-motion";
import { Reveal, StaggerContainer, StaggerItem } from "./Reveal";
import { Check, X, Star, Crown, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const BRANDS = [
  {
    name: "Limatambo",
    type: "Internacional Premium",
    tier: "premium",
    description: "Vidrio y aluminio importado de primera calidad. Estándares internacionales, certificaciones de seguridad.",
    features: [
      { label: "Vidrio templado certificado", value: true },
      { label: "Aluminio anodizado clase A", value: true },
      { label: "Acabados premium", value: true },
      { label: "Certificación internacional", value: true },
      { label: "Resistencia superior", value: true },
      { label: "Variedad de colores y texturas", value: true },
    ],
    color: "from-primary to-primary/70",
    badge: "🏆 Calidad Internacional",
    highlighted: true,
  },
  {
    name: "Marcas nacionales estándar",
    type: "Nacional estándar",
    tier: "standard",
    description: "Marcas comunes que usan la mayoría de vidrierías. Cumplen con lo básico pero sin certificaciones internacionales.",
    features: [
      { label: "Vidrio templado certificado", value: false },
      { label: "Aluminio anodizado clase A", value: false },
      { label: "Acabados premium", value: false },
      { label: "Certificación internacional", value: false },
      { label: "Resistencia superior", value: false },
      { label: "Variedad de colores y texturas", value: true },
    ],
    color: "from-muted to-muted/70",
    badge: "Estándar local",
    highlighted: false,
  },
];

const ADVANTAGES = [
  {
    icon: Crown,
    title: "Calidad internacional",
    desc: "Limatambo cumple estándares internacionales que las marcas locales no tienen. Mismo nivel que marcas europeas.",
  },
  {
    icon: Sparkles,
    title: "Acabados superiores",
    desc: "Anodizado clase A, sin imperfecciones, mejor apariencia y mayor durabilidad del acabado.",
  },
  {
    icon: Star,
    title: "Resistencia comprobada",
    desc: "Vidrio templado certificado que pasa pruebas de impacto internacionales. Más seguro para tu familia.",
  },
];

export function ComparativaMarcas() {
  return (
    <section id="marcas" className="py-20 lg:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Comparativa de calidad
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Calidad <span className="text-gradient-teal">internacional</span> vs estándar
          </h2>
          <p className="text-muted-foreground text-lg">
            Trabajamos con Limatambo (importado, calidad internacional) - no con marcas simples.
            Conoce la diferencia y por qué importa para tu proyecto.
          </p>
        </Reveal>

        {/* Cards comparativas */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
          {BRANDS.map((brand) => (
            <motion.div
              key={brand.name}
              whileHover={{ y: -5 }}
              className={cn(
                "relative rounded-3xl overflow-hidden border-2 bg-card p-6 lg:p-8",
                brand.highlighted
                  ? "border-primary shadow-2xl scale-105"
                  : "border-border opacity-90"
              )}
            >
              {brand.highlighted && (
                <div className={cn("absolute top-0 left-0 right-0 bg-gradient-to-r", brand.color, "text-primary-foreground py-1.5 text-center text-xs font-bold uppercase tracking-wider")}>
                  ⭐ Recomendado por El Proletario
                </div>
              )}

              <div className="text-center pt-6">
                <span className={cn(
                  "inline-block px-3 py-1 rounded-full text-xs font-bold mb-3",
                  brand.highlighted ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                )}>
                  {brand.badge}
                </span>
                <h3 className={cn(
                  "text-2xl lg:text-3xl font-bold mb-1",
                  brand.highlighted && "text-primary"
                )}>
                  {brand.name}
                </h3>
                <p className="text-xs text-muted-foreground mb-4">{brand.type}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {brand.description}
                </p>
              </div>

              <div className="space-y-2.5">
                {brand.features.map((feature) => (
                  <div
                    key={feature.label}
                    className="flex items-center gap-3 text-sm"
                  >
                    <div className={cn(
                      "w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0",
                      feature.value ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    )}>
                      {feature.value ? (
                        <Check className="w-3 h-3" strokeWidth={3} />
                      ) : (
                        <X className="w-3 h-3" strokeWidth={3} />
                      )}
                    </div>
                    <span className={cn(
                      feature.value ? "text-foreground" : "text-muted-foreground line-through"
                    )}>
                      {feature.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Ventajas */}
        <StaggerContainer
          staggerChildren={0.1}
          className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto"
        >
          {ADVANTAGES.map((adv) => (
            <StaggerItem key={adv.title}>
              <div className="rounded-2xl border border-border bg-card p-5 h-full">
                <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">
                  <adv.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold mb-1">{adv.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {adv.desc}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* CTA */}
        <Reveal delay={0.3} className="text-center mt-10">
          <p className="text-sm text-muted-foreground mb-4 max-w-xl mx-auto">
            En El Proletario traemos vidrio y aluminio de calidad internacional porque
            tu proyecto merece lo mejor. La diferencia se nota en acabados, durabilidad y seguridad.
          </p>
          <a
            href="#contacto"
            className="inline-block px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
          >
            Cotiza con calidad Limatambo
          </a>
        </Reveal>
      </div>
    </section>
  );
}
