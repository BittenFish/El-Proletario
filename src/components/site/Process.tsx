"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { Reveal, StaggerContainer, StaggerItem } from "./Reveal";
import { PhoneCall, Ruler, Wrench, Sparkles, CheckCircle2 } from "lucide-react";
import { BUSINESS } from "@/lib/business";

const STEPS = [
  {
    icon: PhoneCall,
    title: "01. Contacto",
    desc: "Escríbenos por WhatsApp al 937 339 125 o llena el formulario. Te contactamos en menos de 24 horas para entender tu proyecto.",
  },
  {
    icon: Ruler,
    title: "02. Medición y diseño",
    desc: "Visita técnica gratuita a domicilio en Huaraz y alrededores. Tomamos medidas exactas y te presentamos la propuesta con detalle.",
  },
  {
    icon: Wrench,
    title: "03. Fabricación e instalación",
    desc: "Fabricamos en nuestro taller de Huaraz con control de calidad. Instalación profesional en 2-5 días según el proyecto.",
  },
  {
    icon: Sparkles,
    title: "04. Soporte y post-venta",
    desc: "Soporte técnico post-instalación para ajustes, mantenimiento preventivo y atención a cualquier consulta. Estamos para ayudarte cuando lo necesites.",
  },
];

const STATS = [
  { value: BUSINESS.stats.projectsCompleted, suffix: "+", label: "Proyectos entregados" },
  { value: BUSINESS.stats.yearsExperience, suffix: " años", label: "En el mercado" },
  { value: BUSINESS.stats.happyClients, suffix: "+", label: "Clientes felices" },
  { value: BUSINESS.stats.satisfactionRate, suffix: "%", label: "Satisfacción" },
];

export function Process() {
  return (
    <section id="proceso" className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="container mx-auto px-4 relative">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Cómo trabajamos
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Tu proyecto en <span className="text-gradient-teal">4 pasos</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Un proceso transparente de principio a fin. Sin sorpresas, sin
            costos ocultos, sin tiempos muertos.
          </p>
        </Reveal>

        <StaggerContainer
          staggerChildren={0.12}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-20"
        >
          {STEPS.map((step, i) => (
            <StaggerItem key={step.title}>
              <div className="relative h-full">
                {/* Connector line for desktop */}
                {i < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[60%] w-full h-0.5 bg-gradient-to-r from-primary/40 to-transparent" />
                )}

                <div className="relative glass-shine rounded-2xl p-6 border border-border bg-card h-full">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary/70 text-primary-foreground flex items-center justify-center mb-5 shadow-md">
                    <step.icon className="w-7 h-7" strokeWidth={2} />
                  </div>
                  <h3 className="text-base font-bold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Stats */}
        <Reveal delay={0.2}>
          <div className="rounded-3xl bg-gradient-to-br from-primary to-primary/80 p-8 lg:p-12 text-primary-foreground shadow-2xl">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {STATS.map((stat) => (
                <StatCounter
                  key={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              ))}
            </div>
          </div>
        </Reveal>

        {/* Why us inline */}
        <Reveal delay={0.3} className="mt-12">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            {[
              "Medición gratuita en Huaraz",
              "Visita técnica sin costo",
              "Calidad garantizada",
              "Técnicos de confianza",
              "Yape · Plin · Tarjetas",
            ].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function StatCounter({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration: 2,
        ease: "easeOut",
      });
      return controls.stop;
    }
  }, [isInView, value, count]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl lg:text-5xl font-bold tracking-tight">
        <motion.span>{rounded}</motion.span>
        {suffix}
      </div>
      <p className="text-xs lg:text-sm uppercase tracking-wider opacity-90 mt-2">
        {label}
      </p>
    </div>
  );
}
