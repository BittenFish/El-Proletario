"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "./Reveal";
import { BookOpen, Search, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface Term {
  term: string;
  category: "vidrio" | "aluminio" | "herrajes" | "general";
  definition: string;
  example?: string;
}

const TERMS: Term[] = [
  // Espesores de vidrio - terminología común en Perú
  {
    term: "Vidrio Semidoble (3mm)",
    category: "vidrio",
    definition: "Vidrio de 3 milímetros de espesor, el más delgado que manejamos. Se usa para vidrios catedrales (incoloro y color) y vidrio incoloro en ventanas pequeñas, muebles y aplicaciones donde no se requiere mayor resistencia.",
    example: "Ventanas pequeñas, cuadros, vitrinas internas.",
  },
  {
    term: "Vidrio Doble (4mm)",
    category: "vidrio",
    definition: "Vidrio de 4 milímetros de espesor. Intermedio entre el semidoble y el triple. Disponible en incoloro, bronce, reflejante y ácido/arenado. Versátil para ventanas residenciales y puertas internas.",
    example: "Ventanas medianas, puertas, divisiones livianas.",
  },
  {
    term: "Vidrio Triple (5.5mm y 6mm)",
    category: "vidrio",
    definition: "Vidrio de 5.5 o 6 milímetros de espesor. Más resistente que el doble, recomendado para ventanas grandes, puertas principales y aplicaciones donde se requiere mayor seguridad. Disponible en incoloro, bronce, reflejante y ácido.",
    example: "Ventanas grandes, puertas principales, mamparas.",
  },
  {
    term: "Vidrio 8mm",
    category: "vidrio",
    definition: "Vidrio de 8 milímetros, el más grueso que manejamos en incoloro. Usado para aplicaciones que requieren alta resistencia como mamparas de baño, barandas y vidrios de seguridad.",
    example: "Mamparas, barandas, vidrios de seguridad.",
  },
  {
    term: "Vidrio Templado",
    category: "vidrio",
    definition: "Vidrio sometido a un proceso de calentamiento (650°C) y enfriamiento rápido que lo hace 4-5 veces más resistente que el vidrio común. Al romperse se desintegra en pequeños fragmentos redondeados seguros.",
    example: "Obligatorio en mamparas de baño, puertas y barandas.",
  },
  {
    term: "Vidrio Catedral",
    category: "vidrio",
    definition: "Vidrio translúcido con textura decorativa que permite el paso de luz pero bloquea la visibilidad directa. Disponible en 3mm en variedad de texturas (llovizna, martelé, delta) y colores.",
    example: "Baños, divisiones, puertas interiores, muebles.",
  },
  {
    term: "Vidrio Incoloro",
    category: "vidrio",
    definition: "Vidrio transparente clásico de máxima claridad y luminosidad. Lo manejamos en 5 espesores: 3mm, 4mm, 5.5mm, 6mm y 8mm. La opción más versátil para cualquier proyecto.",
    example: "Ventanas, mamparas, vitrinas, muebles.",
  },
  {
    term: "Vidrio Bronce",
    category: "vidrio",
    definition: "Vidrio tintado en color bronce que combina estética con control solar. Reduce el paso de luz y brillo, da privacidad media. Disponible en 4mm, 5.5mm y 6mm.",
    example: "Puertas, ventanas exteriores, fachadas.",
  },
  {
    term: "Vidrio Reflejante",
    category: "vidrio",
    definition: "Vidrio con capa reflectiva que reduce el ingreso de calor y brillo solar. Ofrece privacidad diurna (se ve desde el lado oscuro). Disponible en 4mm, 5.5mm y 6mm.",
    example: "Fachadas, ventanas con sol directo, oficinas.",
  },
  {
    term: "Vidrio Ácido / Arenado",
    category: "vidrio",
    definition: "Vidrio con tratamiento químico (ácido) o mecánico (arenado) que crea una superficie mate translúcida. Elegante y moderno, ofrece privacidad con máxima difusión de luz. Disponible en 4mm y 6mm.",
    example: "Puertas, divisiones de oficina, baños modernos, letreros.",
  },
  {
    term: "Vidrio Laminado",
    category: "vidrio",
    definition: "Dos o más capas de vidrio unidas por una película de PVB. Al romperse los fragmentos quedan pegados a la película, evitando caídas peligrosas.",
    example: "Barandas, fachadas, vidrios de seguridad.",
  },
  {
    term: "Doble Cámara",
    category: "vidrio",
    definition: "Conjunto de dos vidrios separados por una cámara de aire o gas. Mejora el aislamiento térmico y acústico.",
    example: "Recomendado para zonas frías o ruidosas.",
  },
  // Aluminio
  {
    term: "Sistema Directo",
    category: "aluminio",
    definition: "Sistema de instalación de vidrio sin marco visible. El vidrio se fija directamente al piso, pared o techo con herrajes especiales. Estética minimalista.",
    example: "Mamparas walk-in y divisiones modernas.",
  },
  {
    term: "Estructura",
    category: "aluminio",
    definition: "Sistema intermedio entre el Sistema Directo y la Serie 25. Combina la estética limpia del directo con la estructura del aluminio. Versátil para proyectos que requieren más soporte que el directo pero menor perfil que la serie 25.",
    example: "Mamparas, ventanas medianas, divisiones.",
  },
  {
    term: "Serie 20",
    category: "aluminio",
    definition: "Perfil de aluminio de 20mm de ancho, básico y económico. Ideal para ventanas corredizas pequeñas y residenciales. Ligero y resistente a la humedad.",
    example: "Ventanas corredizas de baños y habitaciones.",
  },
  {
    term: "Serie 25",
    category: "aluminio",
    definition: "Perfil de 25mm más robusto y reforzado que la serie 20. Para ventanas medianas a grandes y puertas corredizas. Cuenta con rodamientos de nylon para deslizamiento suave.",
    example: "Ventanas de sala, puertas de balcón.",
  },
  {
    term: "Serie 80",
    category: "aluminio",
    definition: "Sistema pesado de 80mm para ventanales grandes y cerramientos de terrazas. Máxima resistencia al viento y la intemperie. Uso intensivo.",
    example: "Cerramientos de terrazas, ventanales de edificios.",
  },
  {
    term: "Maderado",
    category: "aluminio",
    definition: "Acabado de aluminio que imita el color y textura de la madera. Sublimación con patrón madera, ideal para mantener el estilo rústico o clásico de una casa.",
    example: "Ventanas y puertas en casas de estilo rústico.",
  },
  {
    term: "Madera Tacto",
    category: "aluminio",
    definition: "Acabado premium de aluminio que no solo imita el color de la madera sino también su textura al tacto. La opción más realista para quienes quieren apariencia de madera con las ventajas del aluminio.",
    example: "Proyectos premium y casas de campo.",
  },
  // Herrajes
  {
    term: "Herrajes Inox 304",
    category: "herrajes",
    definition: "Acero inoxidable 304, resistente a la corrosión en condiciones normales. Apto para uso interior y exterior sin exposición directa a salitre.",
    example: "Herrajes de ventanas, mamparas, puertas.",
  },
  {
    term: "Herrajes Inox 316",
    category: "herrajes",
    definition: "Acero inoxidable grado marino, máximo resistencia a corrosión. Recomendado para zonas húmedas, cerca del mar o con alta exposición a lluvia.",
    example: "Barandas de baños, mamparas premium, exterior costero.",
  },
  {
    term: "Baranda Inox",
    category: "herrajes",
    definition: "Baranda fabricada 100% en acero inoxidable (304 o 316). Para interior (escaleras, balcones) y exterior (terrazas, jardines). Máxima durabilidad y bajo mantenimiento.",
    example: "Escaleras, balcones, terrazas, zonas húmedas.",
  },
  // General
  {
    term: "Bisel",
    category: "general",
    definition: "Corte angular en el borde del vidrio o espejo, que le da un acabado decorativo y de seguridad (evita bordes cortantes).",
    example: "Espejos decorativos, muebles de vidrio.",
  },
  {
    term: "Hidrofóbico",
    category: "general",
    definition: "Tratamiento químico que repele el agua y reduce manchas. Ideal para mamparas de baño en zonas con agua dura.",
    example: "Mamparas con tratamiento anti-cal.",
  },
  {
    term: "Cuadro de 1/2\"",
    category: "aluminio",
    definition: "Marco de aluminio con perfil cuadrado de media pulgada (12.7mm) de lado. Usado para espejos y cuadros pequeños.",
    example: "Espejos de baño, marcos de fotos.",
  },
  {
    term: "Acrílico",
    category: "general",
    definition: "Material plástico transparente más liviano y resistente al impacto que el vidrio. Se raya más fácil pero no se rompe en fragmentos.",
    example: "Pizarras acrílicas, dome, ventanas de seguridad.",
  },
  {
    term: "Policarbonato",
    category: "general",
    definition: "Plástico transparente extremadamente resistente al impacto (250 veces más que el vidrio). Usado donde se necesita seguridad alta.",
    example: "Cobertizos, divisiones industriales.",
  },
];

const CATEGORIES = [
  { value: "todos", label: "Todos" },
  { value: "vidrio", label: "Vidrios" },
  { value: "aluminio", label: "Aluminio" },
  { value: "herrajes", label: "Herrajes" },
  { value: "general", label: "General" },
];

export function Glosario() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("todos");
  const [openTerm, setOpenTerm] = useState<string | null>(null);

  const filtered = TERMS.filter((t) => {
    const matchSearch =
      !search ||
      t.term.toLowerCase().includes(search.toLowerCase()) ||
      t.definition.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "todos" || t.category === category;
    return matchSearch && matchCategory;
  });

  return (
    <section id="glosario" className="py-20 lg:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            <BookOpen className="w-4 h-4" />
            Glosario
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Diccionario del <span className="text-gradient-teal">vidrio y aluminio</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            ¿No entiendes algún término técnico? Búscalo aquí y aprende qué
            significa antes de cotizar. Términos reales usados en vidrierías
            del Perú.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="max-w-3xl mx-auto">
            {/* Search */}
            <div className="relative mb-4">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Buscar término (ej: templado, serie 20, bisel, semidoble)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-11 rounded-xl h-12"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setCategory(cat.value)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium transition-all",
                    category === cat.value
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border border-border hover:border-primary/40"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Terms list */}
            <div className="space-y-2">
              {filtered.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  No se encontraron términos. Prueba con otra búsqueda.
                </p>
              ) : (
                filtered.map((item) => (
                  <div
                    key={item.term}
                    className="rounded-xl border border-border bg-card overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenTerm(openTerm === item.term ? null : item.term)}
                      className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-full bg-primary/10 text-primary">
                          {item.category}
                        </span>
                        <span className="font-semibold">{item.term}</span>
                      </div>
                      <ChevronDown
                        className={cn(
                          "w-5 h-5 text-muted-foreground transition-transform",
                          openTerm === item.term && "rotate-180"
                        )}
                      />
                    </button>
                    <AnimatePresence>
                      {openTerm === item.term && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="p-4 pt-0">
                            <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                              {item.definition}
                            </p>
                            {item.example && (
                              <p className="text-xs text-primary bg-primary/5 px-3 py-2 rounded-lg">
                                <strong>Ejemplo:</strong> {item.example}
                              </p>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
