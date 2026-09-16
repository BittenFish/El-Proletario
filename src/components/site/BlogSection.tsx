"use client";

import { motion } from "framer-motion";
import { Reveal, StaggerContainer, StaggerItem } from "./Reveal";
import { Clock, ArrowRight, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

const ARTICLES = [
  {
    id: "elegir-vidrio-bano",
    title: "Cómo elegir vidrio para baño en Huaraz",
    excerpt: "Guía completa para elegir entre vidrio templado 8mm, 10mm o 12mm. Considera la altura del techo, ventilación y privacidad según el clima frío de la sierra.",
    category: "Guías",
    readTime: "5 min",
    date: "2026",
    icon: "🚿",
    gradient: "from-cyan-500 to-teal-600",
  },
  {
    id: "mantenimiento-mamparas",
    title: "Mantenimiento de mamparas: tips prácticos",
    excerpt: "Aprende a mantener tu mampara de vidrio como nueva por años. Productos recomendados, frecuencia de limpieza y qué evitar para no dañar el tratamiento hidrofóbico.",
    category: "Cuidados",
    readTime: "4 min",
    date: "2026",
    icon: "✨",
    gradient: "from-emerald-500 to-green-600",
  },
  {
    id: "serie-aluminio-correcta",
    title: "¿Qué serie de aluminio elegir para mi ventana?",
    excerpt: "Diferencias entre Sistema Directo, Serie 20, 25 y 80. Cuál te conviene según el tamaño de la ventana, ubicación y presupuesto. Casos reales en Huaraz.",
    category: "Guías",
    readTime: "6 min",
    date: "2026",
    icon: "🪟",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    id: "vidrio-reflejante-sierra",
    title: "Vidrio reflejante en la sierra: ¿vale la pena?",
    excerpt: "El sol de altura en Huaraz es intenso. Analizamos si el vidrio reflejante realmente reduce calor y brillo, y cuándo es una inversión inteligente.",
    category: "Análisis",
    readTime: "5 min",
    date: "2026",
    icon: "☀️",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    id: "acrilico-vs-vidrio",
    title: "Acrílico vs vidrio: cuándo elegir cada uno",
    excerpt: "Comparativa real entre acrílico y vidrio templado para duchas, divisiones y ventanas. Precio, peso, resistencia, transparencia y mantenimiento.",
    category: "Comparativas",
    readTime: "7 min",
    date: "2026",
    icon: "🔄",
    gradient: "from-purple-500 to-pink-600",
  },
  {
    id: "medir-ventana-correctamente",
    title: "Cómo medir correctamente una ventana para cotizar",
    excerpt: "Errores comunes al medir ventanas y cómo evitarlos. La regla del redondeo al múltiplo de 5 y por qué los vidrieros la aplicamos.",
    category: "Tutoriales",
    readTime: "4 min",
    date: "2026",
    icon: "📏",
    gradient: "from-rose-500 to-red-600",
  },
];

const CATEGORIES = ["Todos", "Guías", "Cuidados", "Análisis", "Comparativas", "Tutoriales"];

export function BlogSection() {
  return (
    <section id="blog" className="py-20 lg:py-28 relative">
      <div className="container mx-auto px-4">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            <BookOpen className="w-4 h-4" />
            Blog y consejos
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Aprende más sobre <span className="text-gradient-teal">vidrio y aluminio</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Artículos prácticos para que tomes la mejor decisión en tu próximo
            proyecto. Escritos desde Huaraz para clientes de toda Áncash.
          </p>
        </Reveal>

        <StaggerContainer
          staggerChildren={0.08}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {ARTICLES.map((article) => (
            <StaggerItem key={article.id}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group h-full rounded-2xl overflow-hidden border border-border bg-card shadow-sm hover:shadow-xl transition-shadow cursor-pointer"
              >
                {/* Header with gradient and icon */}
                <div className={`relative h-40 bg-gradient-to-br ${article.gradient} overflow-hidden`}>
                  <div className="absolute inset-0 bg-grid opacity-20" />
                  <div className="absolute top-4 left-4">
                    <span className="px-2.5 py-1 rounded-full bg-white/25 backdrop-blur text-white text-[10px] font-bold uppercase tracking-wider">
                      {article.category}
                    </span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-6xl opacity-90 group-hover:scale-110 transition-transform">
                      {article.icon}
                    </span>
                  </div>
                  {/* Hover shine */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity" />
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                    <span>·</span>
                    <span>{article.date}</span>
                  </div>
                  <h3 className="font-bold text-base mb-2 leading-tight group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center gap-1 text-sm font-medium text-primary">
                    Leer artículo
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* CTA */}
        <Reveal delay={0.2}>
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">
              ¿Tienes una duda específica sobre tu proyecto?
            </p>
            <Button asChild variant="outline" size="lg" className="rounded-full">
              <a href="#contacto">
                Consúltanos directamente
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
