"use client";

import { motion } from "framer-motion";
import {
  Frame,
  DoorOpen,
  Bath,
  Square,
  Fence,
  AppWindow,
  Layers,
  Wrench,
  ArrowUpRight,
  Boxes,
  RulerIcon,
  ShowerHead,
  LayoutGrid,
  Shield,
} from "lucide-react";
import { Reveal, StaggerContainer, StaggerItem } from "./Reveal";

const SERVICES = [
  {
    icon: Boxes,
    title: "Venta de Aluminios",
    desc: "Venta al por mayor y menor de perfiles de aluminio en todos los colores y series. Sistema Directo, Estructura, Serie 20, 25, 80 y más. Stock permanente para distribución.",
    features: ["Por mayor y menor", "Todas las series", "5 colores disponibles", "Stock permanente"],
    tag: "Al por mayor",
    featured: true,
  },
  {
    icon: AppWindow,
    title: "Instalación de Ventanas y Puertas",
    desc: "Instalación profesional con Sistema Directo, Estructura, Serie 20, Serie 25 y Serie 80. Ventanas corredizas, abatibles, fijas y puertas de cristal a medida.",
    features: ["Sistema Directo", "Estructura intermedia", "Serie 20, 25, 80", "Soporte post-venta"],
    featured: false,
  },
  {
    icon: Frame,
    title: "Mamparas de Vidrio Templado",
    desc: "Mamparas para baños, duchas y divisiones con vidrio templado 8mm. Tratamiento hidrofóbico opcional. Acabados premium en herrajes cromados, negros o dorados.",
    features: ["Vidrio templado 8mm", "Tratamiento anti-cal", "Herrajes premium", "A medida"],
    tag: "Más solicitado",
    featured: false,
  },
  {
    icon: Layers,
    title: "Instalación de Vidrios",
    desc: "Instalamos todos los tipos de vidrio: catedral (3mm), incoloro (3, 4, 5.5, 6, 8mm), bronce (4, 5.5, 6mm), reflejante (4, 5.5, 6mm) y ácido/arenado (4, 6mm).",
    features: ["Catedral 3mm", "Incoloro 3-8mm", "Bronce y reflejante", "Ácido / arenado"],
    featured: false,
  },
  {
    icon: ShowerHead,
    title: "Duchas con Acrílico y Vidrio",
    desc: "Cabinas de ducha en acrílico o vidrio templado. Soluciones modernas y resistentes para tu baño. Diseños a medida con perfiles de aluminio en color a elección.",
    features: ["Acrílico premium", "Vidrio templado 8mm", "Diseño moderno", "Instalación profesional"],
    featured: false,
  },
  {
    icon: Square,
    title: "Acrílicos y Policarbonato",
    desc: "Venta e instalación de acrílicos, policarbonato y pizarras acrílicas. Para ventanas, dome, divisiones, letreros, muebles y más. Corte a medida en el acto.",
    features: ["Acrílico transparente", "Policarbonato", "Pizarras acrílicas", "Corte a medida"],
    featured: false,
  },
  {
    icon: RulerIcon,
    title: "Cuadros de Aluminio",
    desc: "Fabricamos todo tipo de cuadros de aluminio: 1/2\", 3/4\", 1\" y más. Para espejos, fotos, cuadros, obras de arte y carteles. Corte milimétrico y ensamblado profesional.",
    features: ["1/2 pulgada", "3/4 pulgada", "1 pulgada", "A medida"],
    featured: false,
  },
  {
    icon: LayoutGrid,
    title: "Accesorios para Vidriería",
    desc: "Venta de accesorios para duchas, ventanas, puertas y más. Herrajes, bisagras, manijas, rieles, perfiles, gomas, felpas y complementos para todo tipo de proyectos.",
    features: ["Para duchas", "Para ventanas", "Para puertas", "Variedad completa"],
    featured: false,
  },
  {
    icon: Shield,
    title: "Barandas de Cristal e Inox",
    desc: "Barandas de cristal templado/laminado con perfilería inoxidable para escaleras, balcones y terrazas. También barandas 100% inoxidable para interior y exterior. Seguridad y diseño.",
    features: ["Cristal + inox", "100% inoxidable", "Interior y exterior", "Acero 304/316"],
    tag: "Nuevo",
    featured: false,
  },
  {
    icon: Fence,
    title: "Barandas de Cristal",
    desc: "Barandas para escaleras, balcones y terrazas con vidrio laminado y fijaciones de acero inoxidable. Cumplen normativas de seguridad con acabado elegante.",
    features: ["Laminado 8+8mm", "Acero inoxidable", "Soporte certificado", "A medida"],
    featured: false,
  },
  {
    icon: Wrench,
    title: "Mantenimiento y Reparación",
    desc: "Servicio técnico post-venta para ajustes, sellado, cambio de herrajes y reparaciones. Respuesta en 48 horas en Huaraz y alrededores. Todas las marcas y modelos.",
    features: ["48h respuesta", "Repuestos originales", "Soporte garantizado", "Todas las marcas"],
    featured: false,
  },
];

export function Services() {
  return (
    <section id="servicios" className="py-20 lg:py-28 relative">
      <div className="container mx-auto px-4">
        <Reveal className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Nuestros servicios
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Todo en vidrio, aluminio y <span className="text-gradient-teal">acabados</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Venta de aluminios al por mayor y menor, instalación profesional con
            todas las series, vidrios de todos los tipos y espesores, acrílicos,
            cuadros, accesorios y barandas. Una sola tienda para todos tus
            proyectos en Huaraz y Áncash.
          </p>
        </Reveal>

        <StaggerContainer
          staggerChildren={0.07}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {SERVICES.map((service) => (
            <StaggerItem key={service.title}>
              <ServiceCard {...service} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

interface ServiceCardProps {
  icon: React.ElementType;
  title: string;
  desc: string;
  features: string[];
  tag?: string;
  featured?: boolean;
}

function ServiceCard({ icon: Icon, title, desc, features, tag, featured }: ServiceCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`group relative h-full glass-shine rounded-2xl p-6 border transition-colors ${
        featured
          ? "border-primary/30 bg-primary/5"
          : "border-border hover:border-primary/30 bg-card"
      }`}
    >
      {tag && (
        <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-accent/20 text-accent-foreground text-[10px] font-bold uppercase tracking-wider">
          {tag}
        </span>
      )}

      <div className="relative">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110 ${
            featured
              ? "bg-primary text-primary-foreground"
              : "bg-primary/10 text-primary"
          }`}
        >
          <Icon className="w-6 h-6" strokeWidth={2} />
        </div>

        <h3 className="text-base font-bold mb-2 leading-tight">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          {desc}
        </p>

        <ul className="space-y-1.5">
          {features.map((f) => (
            <li
              key={f}
              className="flex items-center gap-2 text-xs text-muted-foreground"
            >
              <span className="w-1 h-1 rounded-full bg-primary" />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-5 pt-5 border-t border-border/60 flex items-center justify-between text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
          <a href="#contacto" className="flex items-center gap-1">
            Cotizar
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
