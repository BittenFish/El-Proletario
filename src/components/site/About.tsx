"use client";

import { motion } from "framer-motion";
import { Reveal, StaggerContainer, StaggerItem } from "./Reveal";
import {
  Heart,
  Target,
  Award,
  Users,
  MapPin,
  Calendar,
  Sparkles,
} from "lucide-react";
import { BUSINESS } from "@/lib/business";

const VALUES = [
  {
    icon: Target,
    title: "Misión",
    desc: "Brindar soluciones en vidrio y aluminio de calidad superior a las familias y empresas de Huaraz y Áncash, con precios justos, instalación profesional y soporte técnico.",
  },
  {
    icon: Heart,
    title: "Visión",
    desc: "Ser la vidriería líder en la región Áncash, reconocida por su calidad, innovación y compromiso con cada cliente, desde proyectos residenciales hasta comerciales.",
  },
  {
    icon: Award,
    title: "Valores",
    desc: "Honestidad, calidad, puntualidad y trato humano. Cumplimos lo que prometemos y respaldamos cada trabajo con soporte técnico.",
  },
];

const MILESTONES = [
  { year: `Hace ${BUSINESS.stats.yearsExperience} años`, text: "Inicio de operaciones en Huaraz" },
  { year: "Hoy", text: `${BUSINESS.stats.projectsCompleted}+ proyectos entregados en toda Áncash` },
  { year: "Próximo", text: "Seguir creciendo con la región" },
];

export function About() {
  return (
    <section id="nosotros" className="py-20 lg:py-28 bg-muted/30 relative">
      <div className="container mx-auto px-4">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Sobre nosotros
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Una vidriería <span className="text-gradient-teal">de Huaraz</span> para Áncash
          </h2>
          <p className="text-muted-foreground text-lg">
            Conoce la historia y el equipo detrás de Vidrios y Aluminios
            "El Proletario".
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-16">
          {/* Visual */}
          <Reveal>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-primary to-primary/70 shadow-2xl">
                <div className="absolute inset-0 bg-grid opacity-20" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-primary-foreground p-8">
                  <Sparkles className="w-16 h-16 mb-6" strokeWidth={1.5} />
                  <p className="text-5xl lg:text-7xl font-bold tracking-tight">
                    +{BUSINESS.stats.yearsExperience}
                  </p>
                  <p className="text-lg font-medium mt-2 opacity-90">
                    Años sirviendo a Huaraz
                  </p>
                  <div className="mt-6 pt-6 border-t border-white/20 text-center">
                    <p className="text-sm opacity-90">
                      Vidriería tradicional con tecnología moderna
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-5 -left-5 rounded-2xl bg-card border border-border shadow-xl p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Ubicación</p>
                    <p className="font-semibold text-sm">Huaraz, Áncash</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute -top-5 -right-5 rounded-2xl bg-card border border-border shadow-xl p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-accent/15 text-accent-foreground flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Clientes felices</p>
                    <p className="font-semibold text-sm">+{BUSINESS.stats.happyClients}</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </Reveal>

          {/* Story */}
          <Reveal delay={0.1}>
            <div>
              <h3 className="text-2xl font-bold mb-4">Nuestra historia</h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Vidrios y Aluminios "El Proletario" nació en Huaraz con la
                  misión de ofrecer productos de vidriería de calidad a precios
                  accesibles para las familias y empresas de la región Áncash.
                </p>
                <p>
                  Desde nuestros inicios, hemos crecido gracias a la confianza de
                  nuestros clientes. Hoy contamos con un taller equipado, personal
                  capacitado y experiencia en todo tipo de proyectos: desde
                  mamparas de baño hasta cerramientos de edificios, ventanas
                  residenciales, barandas, espejos y mucho más.
                </p>
                <p>
                  Trabajamos con todas las series de aluminio del mercado peruano
                  (Sistema Directo, Serie 20, 25, 80 y más), todos los tipos de
                  vidrio (catedral, reflejante, incoloro, de color), acrílicos,
                  policarbonato y accesorios. Lo que necesites, lo conseguimos.
                </p>
                <p className="text-foreground font-medium">
                  Nuestro compromiso: trabajo bien hecho, precios honestos y soporte
                  real cuando lo necesites.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Mission, Vision, Values */}
        <StaggerContainer
          staggerChildren={0.1}
          className="grid md:grid-cols-3 gap-5 mb-16"
        >
          {VALUES.map((value) => (
            <StaggerItem key={value.title}>
              <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.desc}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Timeline */}
        <Reveal delay={0.2}>
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-center mb-8">Nuestra trayectoria</h3>
            <div className="relative">
              <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-0.5 bg-border lg:-translate-x-1/2" />
              <div className="space-y-8">
                {MILESTONES.map((m, i) => (
                  <motion.div
                    key={m.year}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className={`relative pl-12 lg:pl-0 lg:w-1/2 ${
                      i % 2 === 0 ? "lg:pr-12 lg:text-right" : "lg:ml-auto lg:pl-12"
                    }`}
                  >
                    <div
                      className={`absolute w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center left-0 lg:left-auto top-0 ${
                        i % 2 === 0
                          ? "lg:-right-4 lg:left-auto"
                          : "lg:-left-4"
                      }`}
                    >
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                      <p className="text-sm font-bold text-primary mb-1">{m.year}</p>
                      <p className="text-sm text-muted-foreground">{m.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
