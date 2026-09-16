"use client";

import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { Button } from "@/components/ui/button";
import { MessageSquarePlus, Star, Sparkles } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export function Testimonials() {
  return (
    <section id="testimonios" className="py-20 lg:py-28 relative">
      <div className="container mx-auto px-4">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Testimonios
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Lo que dicen <span className="text-gradient-teal">nuestros clientes</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Próximamente compartiremos las experiencias reales de quienes ya
            confiaron en {BUSINESS.shortName} para sus proyectos de vidrio y aluminio.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="max-w-3xl mx-auto">
            <div className="relative rounded-3xl border-2 border-dashed border-border bg-card p-10 lg:p-16 text-center overflow-hidden">
              {/* Decorative floating stars */}
              <motion.div
                aria-hidden
                className="absolute top-6 left-6 text-primary/15"
                animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Star className="w-12 h-12 fill-current" />
              </motion.div>
              <motion.div
                aria-hidden
                className="absolute bottom-6 right-8 text-accent/20"
                animate={{ y: [0, 10, 0], rotate: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <Star className="w-16 h-16 fill-current" />
              </motion.div>
              <motion.div
                aria-hidden
                className="absolute top-1/3 right-6 text-primary/10"
                animate={{ y: [0, -8, 0], rotate: [0, 15, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                <Star className="w-8 h-8 fill-current" />
              </motion.div>

              <div className="relative">
                <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <Sparkles className="w-10 h-10 text-primary" strokeWidth={1.8} />
                </div>

                <h3 className="text-2xl lg:text-3xl font-bold mb-3">
                  ¡Pronto compartiremos testimonios reales!
                </h3>
                <p className="text-muted-foreground text-base lg:text-lg leading-relaxed max-w-xl mx-auto mb-8">
                  Estamos recopilando las experiencias de nuestros clientes en
                  Huaraz y el Callejón de Huaylas. Si ya trabajaste con
                  {" "}{BUSINESS.shortName}, nos encantaría conocer tu opinión.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Button
                    asChild
                    size="lg"
                    className="rounded-full text-base h-12 px-7 shadow-md"
                  >
                    <a
                      href={BUSINESS.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageSquarePlus className="w-4 h-4 mr-2" />
                      Comparte tu experiencia
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="rounded-full text-base h-12 px-7 bg-background/60"
                  >
                    <a href="#contacto">Solicitar cotización</a>
                  </Button>
                </div>

                <p className="mt-8 text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Tu opinión nos ayuda a crecer
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
