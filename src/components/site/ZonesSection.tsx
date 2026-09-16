"use client";

import { motion } from "framer-motion";
import { Reveal, StaggerContainer, StaggerItem } from "./Reveal";
import { MapPin, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COVERAGE_ZONES, BUSINESS } from "@/lib/business";

export function ZonesSection() {
  return (
    <section id="zonas" className="py-20 lg:py-28 relative">
      <div className="container mx-auto px-4">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Cobertura
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Servimos a toda <span className="text-gradient-teal">Áncash</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Aunque estamos en Huaraz, llegamos a toda la región. Revisamos cada
            proyecto y coordinamos la logística para que recibas tu vidrio o
            aluminio donde estés.
          </p>
        </Reveal>

        <StaggerContainer
          staggerChildren={0.05}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 mb-12"
        >
          {COVERAGE_ZONES.map((zone) => (
            <StaggerItem key={zone.name}>
              <motion.div
                whileHover={{ y: -3 }}
                className="rounded-xl border border-border bg-card p-4 h-full"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground px-2 py-0.5 rounded-full bg-muted">
                    {zone.distance}
                  </span>
                </div>
                <p className="font-bold text-sm mb-1">{zone.name}</p>
                <p className="text-xs text-muted-foreground">{zone.note}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* SEO content block */}
        <Reveal delay={0.2}>
          <div className="max-w-4xl mx-auto p-6 lg:p-8 rounded-3xl border border-border bg-muted/30">
            <h3 className="text-xl font-bold mb-4">
              Vidriería y aluminios en Huaraz y toda la región de Áncash
            </h3>
            <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
              <p>
                Desde Huaraz, capital de la región Áncash, atendemos a clientes de
                todo el Callejón de Huaylas (Carhuaz, Yungay, Caraz, Mancos, Mato),
                la sierra oriental (Huarí, Chiquián) y la costa (Casma, Huarmey,
                Chimbote). Sea cual sea tu ubicación en Áncash, coordinamos la
                entrega e instalación de tus proyectos de vidrio y aluminio.
              </p>
              <p>
                <strong className="text-foreground">Mamparas en Huaraz:</strong>{" "}
                Fabricamos e instalamos mamparas de vidrio templado para baños,
                duchas y divisiones en toda Huaraz y alrededores. Vidrio 8mm, 10mm
                y 12mm con tratamiento hidrofóbico opcional.
              </p>
              <p>
                <strong className="text-foreground">Ventanas de aluminio:</strong>{" "}
                Instalación profesional con sistema directo, serie 20, serie 25 y
                serie 80 en Huaraz, Carhuaz, Yungay, Caraz y toda Áncash. Ventanas
                corredizas, abatibles y fijas a medida.
              </p>
              <p>
                <strong className="text-foreground">Vidrios catedral, reflejante,
                incoloro y de color:</strong>{" "}
                Venta e instalación de todos los tipos de vidrio para proyectos
                residenciales y comerciales en la región Áncash.
              </p>
            </div>
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal delay={0.3}>
          <div className="text-center mt-10">
            <p className="text-muted-foreground mb-4">
              ¿Estás en otra zona de Áncash? Consúltanos, llegamos a más lugares.
            </p>
            <Button asChild size="lg" className="rounded-full">
              <a href={`https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent("Hola, estoy en [mi zona], ¿hacen entregas aquí?")}`} target="_blank" rel="noopener noreferrer">
                Consultar mi zona
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
