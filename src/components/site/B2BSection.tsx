"use client";

import { motion } from "framer-motion";
import { Reveal, StaggerContainer, StaggerItem } from "./Reveal";
import {
  Building2,
  Truck,
  FileText,
  Users,
  Percent,
  Headphones,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BUSINESS } from "@/lib/business";

const BENEFITS = [
  {
    icon: Percent,
    title: "Descuentos por volumen",
    desc: "Precios especiales al por mayor para constructores, contratistas y proyectos múltiples. Escala de descuentos según cantidad.",
  },
  {
    icon: FileText,
    title: "Facturación empresarial",
    desc: "Emitimos facturas con RUC, orden de compra y todo el soporte documental que necesite tu proyecto o empresa.",
  },
  {
    icon: Truck,
    title: "Entregas coordinadas",
    desc: "Logística programada a obra en Huaraz y toda la región de Áncash. Coordinación directa con el jefe de obra.",
  },
  {
    icon: Users,
    title: "Ejecutivo dedicado",
    desc: "Un asesor comercial exclusivo para tu cuenta. Atención prioritaria y seguimiento personalizado de cada proyecto.",
  },
  {
    icon: Headphones,
    title: "Soporte técnico",
    desc: "Asesoría en elección de perfiles y vidrios según las necesidades del proyecto. Cálculo de materiales sin costo.",
  },
  {
    icon: Building2,
    title: "Cronograma de obra",
    desc: "Cumplimos tus plazos. Trabajamos con cronogramas coordinados para no retrasar tu obra.",
  },
];

const PROJECT_TYPES = [
  "Edificios multifamiliares",
  "Hoteles y hospedajes",
  "Restaurantes y cafés",
  "Oficinas y coworkings",
  "Clínicas y consultorios",
  "Locales comerciales",
  "Casas y residencias",
  "Remodelaciones",
];

export function B2BSection() {
  return (
    <section id="b2b" className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-glass-radial opacity-40" />

      <div className="container mx-auto px-4 relative">
        <div className="max-w-5xl mx-auto">
          <Reveal className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/15 text-accent-foreground text-sm font-semibold mb-4">
              Para profesionales
            </span>
            <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
              Constructores, arquitectos y <span className="text-gradient-teal">contratistas</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Si trabajas en construcción o diseño en Huaraz y Áncash, tenemos
              beneficios especiales para ti. Precio mayorista, facturación y soporte
              profesional.
            </p>
          </Reveal>

          {/* Benefits grid */}
          <StaggerContainer
            staggerChildren={0.08}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12"
          >
            {BENEFITS.map((benefit) => (
              <StaggerItem key={benefit.title}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="h-full rounded-2xl border border-border bg-card p-6 shadow-sm"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <benefit.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {benefit.desc}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Project types */}
          <Reveal delay={0.2}>
            <div className="rounded-3xl bg-gradient-to-br from-primary to-primary/85 text-primary-foreground p-8 lg:p-12 shadow-xl">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl lg:text-3xl font-bold mb-4">
                    Trabajamos con todo tipo de proyectos
                  </h3>
                  <p className="opacity-90 mb-6 leading-relaxed">
                    Hemos sido proveedores de vidrios y aluminios para
                    construcciones importantes en Huaraz y Áncash. Cuéntanos tu
                    proyecto y te preparamos una propuesta a medida.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      asChild
                      size="lg"
                      className="rounded-full bg-white text-primary hover:bg-white/90 font-semibold"
                    >
                      <a href={`tel:${BUSINESS.phoneRaw}`}>
                        Llamar ahora
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </a>
                    </Button>
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="rounded-full bg-transparent border-white text-white hover:bg-white/10 hover:text-white"
                    >
                      <a href="#contacto">Solicitar propuesta</a>
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {PROJECT_TYPES.map((p) => (
                    <div
                      key={p}
                      className="flex items-center gap-2 text-sm font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                      {p}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
