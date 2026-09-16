"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { PaintBucket, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PROFILE_COLORS = [
  { id: "negro", name: "Negro", color: "#1a1a1a", frameColor: "#000000", desc: "Moderno y elegante, combina con todo" },
  { id: "gris", name: "Gris", color: "#6b7280", frameColor: "#4a5568", desc: "Sobrio y contemporáneo" },
  { id: "natural", name: "Natural", color: "#c8c8c8", frameColor: "#a8a8a8", desc: "Acabado aluminio pulido clásico" },
  { id: "maderado", name: "Maderado", color: "#8b5a2b", frameColor: "#5d3a1a", desc: "Imitación madera, estilo rústico" },
  { id: "madera-tacto", name: "Madera Tacto", color: "#6b3d18", frameColor: "#3d2410", desc: "Madera tacto real, premium" },
];

export function ColorPreview() {
  const [selectedColor, setSelectedColor] = useState(PROFILE_COLORS[2]); // negro por defecto

  return (
    <section id="previsualizador" className="py-20 lg:py-28 bg-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/15 text-accent-foreground text-sm font-semibold mb-4">
            <PaintBucket className="w-4 h-4" />
            Previsualizador
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Elige el <span className="text-gradient-teal">color</span> de tu aluminio
          </h2>
          <p className="text-muted-foreground text-lg">
            Visualiza cómo quedaría tu ventana con diferentes acabados de
            aluminio. Toca un color y míralo aplicado al instante.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-6 items-center">
            {/* Preview window */}
            <div className="lg:col-span-3">
              <motion.div
                layout
                className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-border"
                style={{
                  background: "linear-gradient(135deg, #b3d9ff 0%, #87b8e0 30%, #c2e0c2 70%, #f0e0c0 100%)",
                }}
              >
                {/* Sun */}
                <div className="absolute top-6 right-8 w-16 h-16 rounded-full bg-yellow-200 blur-md opacity-80" />

                {/* Mountains */}
                <svg className="absolute bottom-0 left-0 right-0 w-full" viewBox="0 0 400 200" preserveAspectRatio="none">
                  <polygon points="0,200 80,80 140,140 200,60 280,130 360,80 400,140 400,200" fill="#6b8e6b" opacity="0.6" />
                  <polygon points="0,200 60,120 130,170 220,100 300,160 380,120 400,180 400,200" fill="#4a6b4a" opacity="0.7" />
                  {/* Snow caps */}
                  <polygon points="80,80 90,100 70,100" fill="white" opacity="0.9" />
                  <polygon points="200,60 210,80 190,80" fill="white" opacity="0.9" />
                  <polygon points="360,80 370,100 350,100" fill="white" opacity="0.9" />
                </svg>

                {/* Window with selected color frame */}
                <motion.div
                  layout
                  className="absolute inset-8 lg:inset-12 flex items-center justify-center"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <div
                    className="relative w-full h-full max-w-md"
                    style={{
                      background: selectedColor.color,
                      padding: "12px",
                      borderRadius: "8px",
                      boxShadow: `0 8px 32px ${selectedColor.frameColor}40`,
                    }}
                  >
                    {/* Glass panes */}
                    <div className="grid grid-cols-2 gap-1.5 w-full h-full">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className="relative bg-gradient-to-br from-white/60 via-white/30 to-white/10 backdrop-blur-sm border border-white/30 rounded-sm overflow-hidden"
                        >
                          {/* Reflection */}
                          <div
                            className="absolute inset-0 opacity-60"
                            style={{
                              background: "linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.5) 50%, transparent 70%)",
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Label */}
                <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur text-white text-xs font-bold">
                  Acabado: {selectedColor.name}
                </div>
              </motion.div>
            </div>

            {/* Color picker */}
            <div className="lg:col-span-2">
              <div className="rounded-3xl border border-border bg-card p-6 lg:p-8 shadow-sm">
                <h3 className="font-bold mb-1">Acabados disponibles</h3>
                <p className="text-sm text-muted-foreground mb-5">
                  Toca para previsualizar en la ventana
                </p>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  {PROFILE_COLORS.map((color) => (
                    <button
                      key={color.id}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        "flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left",
                        selectedColor.id === color.id
                          ? "border-primary bg-primary/5 shadow-md"
                          : "border-border hover:border-primary/40"
                      )}
                    >
                      <div
                        className="w-10 h-10 rounded-lg border-2 border-white shadow-sm flex-shrink-0"
                        style={{
                          background: color.color,
                          borderColor: color.frameColor,
                        }}
                      />
                      <span className="text-sm font-medium">{color.name}</span>
                    </button>
                  ))}
                </div>

                <div className="rounded-xl bg-muted/50 p-4 mb-5">
                  <p className="text-xs text-muted-foreground mb-1">Acabado seleccionado</p>
                  <p className="font-bold">{selectedColor.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">{selectedColor.desc}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Todos los acabados están disponibles para Sistema Directo, Estructura,
                    Serie 20, 25 y 80. El acabado maderado y madera tacto se hacen por sublimación.
                  </p>
                </div>

                <Button asChild className="w-full rounded-full">
                  <a href="#contacto">Cotizar con este acabado</a>
                </Button>

                <button
                  onClick={() => setSelectedColor(PROFILE_COLORS[2])}
                  className="w-full mt-3 flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors py-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Restablecer
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
