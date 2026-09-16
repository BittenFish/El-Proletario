"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { Calculator, ArrowRight, Check, Ruler, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import {
  PRODUCT_PRICES,
  GLASS_TYPES,
  HARDWARE_TIERS,
  calculateQuote,
  roundToFive,
  type ProductType,
  type GlassType,
  type HardwareTier,
  BUSINESS,
} from "@/lib/business";

export function QuoteCalculator() {
  const [projectType, setProjectType] = useState<ProductType>("mampara");
  const [glassType, setGlassType] = useState<GlassType>("templado10");
  const [hardware, setHardware] = useState<HardwareTier>("premium");
  const [width, setWidth] = useState<string>("100");
  const [height, setHeight] = useState<string>("200");
  const [units, setUnits] = useState(1);

  const widthNum = Number(width) || 0;
  const heightNum = Number(height) || 0;

  const estimate = useMemo(() => {
    if (widthNum <= 0 || heightNum <= 0) return null;
    return calculateQuote({
      widthCm: widthNum,
      heightCm: heightNum,
      projectType,
      glassType,
      hardware,
      units,
    });
  }, [widthNum, heightNum, projectType, glassType, hardware, units]);

  const billedWidth = widthNum > 0 ? roundToFive(widthNum) : 0;
  const billedHeight = heightNum > 0 ? roundToFive(heightNum) : 0;
  const showRounding = widthNum > 0 && (billedWidth !== widthNum || billedHeight !== heightNum);

  return (
    <section
      id="calculadora"
      className="py-20 lg:py-28 bg-muted/30 relative overflow-hidden"
    >
      <div className="absolute top-1/2 -left-32 w-96 h-96 bg-primary/15 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 -right-32 w-96 h-96 bg-accent/15 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-4 relative">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/15 text-accent-foreground text-sm font-semibold mb-4">
            <Calculator className="w-4 h-4" />
            Cotizador interactivo
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Estima tu <span className="text-gradient-teal">presupuesto</span> en segundos
          </h2>
          <p className="text-muted-foreground text-lg">
            Ingresa las medidas de tu proyecto. Nuestro sistema aplica la
            regla de redondeo profesional (al múltiplo de 5 cm) y calcula el
            precio por m². La cotización final se confirma tras la medición
            técnica gratuita.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-6">
            {/* Selector panel */}
            <div className="lg:col-span-3 glass-card rounded-3xl p-6 lg:p-8 space-y-6">
              {/* Project type */}
              <SelectorGroup label="¿Qué necesitas?">
                {(Object.keys(PRODUCT_PRICES) as ProductType[]).map((key) => (
                  <Chip
                    key={key}
                    active={projectType === key}
                    onClick={() => setProjectType(key)}
                  >
                    <span className="mr-1.5">{PRODUCT_PRICES[key].icon}</span>
                    {PRODUCT_PRICES[key].label}
                  </Chip>
                ))}
              </SelectorGroup>

              {/* Dimensions */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Ruler className="w-4 h-4 text-primary" />
                  <label className="text-sm font-medium">Medidas reales (cm)</label>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="width" className="text-xs text-muted-foreground">
                      Ancho (cm)
                    </Label>
                    <Input
                      id="width"
                      type="number"
                      min={1}
                      value={width}
                      onChange={(e) => setWidth(e.target.value)}
                      placeholder="100"
                      className="rounded-xl h-11"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="height" className="text-xs text-muted-foreground">
                      Alto (cm)
                    </Label>
                    <Input
                      id="height"
                      type="number"
                      min={1}
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      placeholder="200"
                      className="rounded-xl h-11"
                    />
                  </div>
                </div>

                {/* Round notice */}
                {showRounding && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 p-3 rounded-xl bg-primary/8 border border-primary/15 flex items-start gap-2 text-xs"
                  >
                    <Info className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <div className="text-muted-foreground">
                      Redondeo profesional aplicado:{" "}
                      <span className="font-semibold text-foreground">
                        {widthNum} × {heightNum} cm
                      </span>{" "}
                      → se factura a{" "}
                      <span className="font-semibold text-primary">
                        {billedWidth} × {billedHeight} cm
                      </span>{" "}
                      (al múltiplo de 5 cm superior).
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Glass type */}
              <SelectorGroup label="Tipo de vidrio">
                {(Object.keys(GLASS_TYPES) as GlassType[]).map((key) => (
                  <Chip
                    key={key}
                    active={glassType === key}
                    onClick={() => setGlassType(key)}
                    variant="glass"
                  >
                    {GLASS_TYPES[key].label}
                  </Chip>
                ))}
              </SelectorGroup>

              {/* Hardware */}
              <SelectorGroup label="Acabado de herrajes">
                {(Object.keys(HARDWARE_TIERS) as HardwareTier[]).map((key) => (
                  <Chip
                    key={key}
                    active={hardware === key}
                    onClick={() => setHardware(key)}
                    variant="hardware"
                  >
                    {HARDWARE_TIERS[key].label}
                  </Chip>
                ))}
              </SelectorGroup>

              {/* Units */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-medium">Cantidad</label>
                  <span className="text-sm text-muted-foreground">
                    {units} {units === 1 ? "unidad" : "unidades"}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setUnits((u) => Math.max(1, u - 1))}
                    className="w-10 h-10 rounded-full border border-border hover:border-primary hover:text-primary transition-colors text-lg font-bold"
                    aria-label="Restar unidad"
                  >
                    −
                  </button>
                  <input
                    type="range"
                    min={1}
                    max={20}
                    value={units}
                    onChange={(e) => setUnits(Number(e.target.value))}
                    className="flex-1 accent-primary"
                    aria-label="Cantidad"
                  />
                  <button
                    onClick={() => setUnits((u) => Math.min(50, u + 1))}
                    className="w-10 h-10 rounded-full border border-border hover:border-primary hover:text-primary transition-colors text-lg font-bold"
                    aria-label="Sumar unidad"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Result panel */}
            <div className="lg:col-span-2 rounded-3xl bg-gradient-to-br from-primary to-primary/85 text-primary-foreground p-6 lg:p-8 shadow-xl flex flex-col">
              <div className="flex items-center gap-2 text-sm opacity-90 mb-1">
                <Calculator className="w-4 h-4" />
                Estimación preliminar
              </div>

              {estimate ? (
                <motion.div
                  key={estimate.total}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="mt-4"
                >
                  <p className="text-sm opacity-80">Desde</p>
                  <div className="text-4xl lg:text-5xl font-bold tracking-tight">
                    S/ {estimate.min.toLocaleString("es-PE")}
                  </div>
                  <p className="text-sm opacity-80 mt-2">
                    Hasta{" "}
                    <span className="font-semibold">
                      S/ {estimate.max.toLocaleString("es-PE")}
                    </span>
                  </p>

                  <div className="mt-6 p-4 rounded-2xl bg-white/10 backdrop-blur">
                    <p className="text-xs opacity-80 mb-2">Detalle del cálculo</p>
                    <ul className="space-y-1.5 text-sm">
                      <li className="flex justify-between">
                        <span className="opacity-80">Medida facturada</span>
                        <span className="font-semibold">
                          {estimate.billedWidth} × {estimate.billedHeight} cm
                        </span>
                      </li>
                      <li className="flex justify-between">
                        <span className="opacity-80">Área total</span>
                        <span className="font-semibold">
                          {(estimate.areaM2 * units).toFixed(2)} m²
                        </span>
                      </li>
                      <li className="flex justify-between">
                        <span className="opacity-80">Precio por m²</span>
                        <span className="font-semibold">
                          S/ {estimate.pricePerM2.toLocaleString("es-PE")}
                        </span>
                      </li>
                      <li className="flex justify-between">
                        <span className="opacity-80">Vidrio</span>
                        <span className="font-semibold">
                          {GLASS_TYPES[glassType].label}
                        </span>
                      </li>
                      <li className="flex justify-between">
                        <span className="opacity-80">Herrajes</span>
                        <span className="font-semibold">
                          {HARDWARE_TIERS[hardware].label}
                        </span>
                      </li>
                      <li className="flex items-center gap-2 pt-2 mt-2 border-t border-white/15">
                        <Check className="w-4 h-4" />
                        Instalación incluida
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4" />
                        Garantía {BUSINESS.stats.warrantyYears} años
                      </li>
                    </ul>
                  </div>
                </motion.div>
              ) : (
                <div className="mt-4 p-6 rounded-2xl bg-white/10 backdrop-blur text-center">
                  <Ruler className="w-10 h-10 mx-auto mb-3 opacity-60" />
                  <p className="text-sm opacity-90">
                    Ingresa las medidas (ancho y alto en cm) para ver el
                    presupuesto estimado.
                  </p>
                </div>
              )}

              <div className="mt-auto pt-6">
                <Button
                  asChild
                  size="lg"
                  className="w-full rounded-full bg-white text-primary hover:bg-white/90 font-semibold shadow-lg"
                >
                  <a href="#contacto">
                    Solicitar cotización exacta
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </Button>
                <p className="text-xs opacity-75 text-center mt-3">
                  * Estimación referencial. Sujeta a medición técnica gratuita.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SelectorGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="text-sm font-medium block mb-3">{label}</label>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
  variant = "default",
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  variant?: "default" | "glass" | "hardware";
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-2.5 rounded-xl text-sm font-medium border transition-all",
        active
          ? "bg-primary text-primary-foreground border-primary shadow-md"
          : "bg-card border-border hover:border-primary/50",
        variant === "glass" && !active && "hover:bg-primary/5"
      )}
    >
      {children}
    </button>
  );
}
