"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "./Reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BUSINESS, roundToFive } from "@/lib/business";
import { notifyBusiness } from "@/lib/notifications";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  RotateCcw,
  Sparkles,
  Send,
  Loader2,
} from "lucide-react";

type MamparaType = "fija" | "corrediza" | "abatible" | "walk-in";
type GlassType = "templado8" | "incoloro6" | "incoloro8" | "catedral3" | "bronce6" | "acido6";
type ProfileColor = "negro" | "gris" | "natural" | "maderado" | "madera-tacto";
type HardwareTier = "standard" | "premium" | "luxury";

const TYPES: { id: MamparaType; name: string; desc: string; icon: string; benefit: string }[] = [
  { id: "fija", name: "Fija", desc: "Sin movimiento. Minimalista y moderna.", icon: "▢", benefit: "Económica y elegante" },
  { id: "corrediza", name: "Corrediza", desc: "Puerta que se desliza. Ideal para baños pequeños.", icon: "▤", benefit: "Ahorra espacio" },
  { id: "abatible", name: "Abatible", desc: "Puerta que abre como las puertas normales.", icon: "▯", benefit: "Acceso amplio" },
  { id: "walk-in", name: "Walk-In", desc: "Sin puerta, entrada abierta. Estilo moderno.", icon: "▯", benefit: "Estilo contemporáneo" },
];

const GLASSES: { id: GlassType; name: string; thickness: string; benefit: string; popular?: boolean }[] = [
  { id: "templado8", name: "Templado 8mm", thickness: "8mm templado", benefit: "Máxima resistencia y seguridad para mamparas", popular: true },
  { id: "incoloro6", name: "Incoloro Triple 6mm", thickness: "6mm triple", benefit: "Versátil, transparente y resistente" },
  { id: "incoloro8", name: "Incoloro 8mm", thickness: "8mm", benefit: "Mayor espesor para mamparas grandes" },
  { id: "catedral3", name: "Catedral 3mm", thickness: "3mm catedral", benefit: "Privacidad con textura decorativa" },
  { id: "bronce6", name: "Bronce 6mm", thickness: "6mm triple bronce", benefit: "Control solar y elegancia" },
  { id: "acido6", name: "Ácido 6mm", thickness: "6mm ácido", benefit: "Mate moderno, máxima difusión de luz" },
];

const COLORS: { id: ProfileColor; name: string; hex: string; desc: string }[] = [
  { id: "negro", name: "Negro", hex: "#1a1a1a", desc: "Moderno y elegante" },
  { id: "gris", name: "Gris", hex: "#6b7280", desc: "Sobrio y contemporáneo" },
  { id: "natural", name: "Natural", hex: "#c8c8c8", desc: "Aluminio pulido clásico" },
  { id: "maderado", name: "Maderado", hex: "#8b5a2b", desc: "Imitación madera" },
  { id: "madera-tacto", name: "Madera Tacto", hex: "#6b3d18", desc: "Madera tacto real, premium" },
];

const HARDWARES: { id: HardwareTier; name: string; desc: string }[] = [
  { id: "standard", name: "Estándar", desc: "Herrajes básicos cromados, buena calidad" },
  { id: "premium", name: "Premium", desc: "Acero inoxidable pulido, mayor durabilidad" },
  { id: "luxury", name: "Lujo", desc: "Inox 316 marino, máxima durabilidad" },
];

const STEPS = ["Tipo", "Medidas", "Vidrio", "Color", "Herrajes", "Resumen"];

export function ConfiguradorMampara() {
  const [step, setStep] = useState(0);
  const [type, setType] = useState<MamparaType | null>(null);
  const [width, setWidth] = useState("120");
  const [height, setHeight] = useState("200");
  const [glass, setGlass] = useState<GlassType | null>(null);
  const [color, setColor] = useState<ProfileColor | null>(null);
  const [hardware, setHardware] = useState<HardwareTier | null>(null);

  const config = useMemo(() => {
    if (!type || !glass || !color || !hardware) return null;
    const widthNum = Number(width) || 0;
    const heightNum = Number(height) || 0;
    if (widthNum <= 0 || heightNum <= 0) return null;

    const billedW = roundToFive(widthNum);
    const billedH = roundToFive(heightNum);
    const areaM2 = Number(((billedW * billedH) / 10000).toFixed(2));

    return { billedW, billedH, areaM2 };
  }, [type, glass, color, hardware, width, height]);

  const canAdvance = useMemo(() => {
    switch (step) {
      case 0: return type !== null;
      case 1: return Number(width) > 0 && Number(height) > 0;
      case 2: return glass !== null;
      case 3: return color !== null;
      case 4: return hardware !== null;
      default: return true;
    }
  }, [step, type, width, height, glass, color, hardware]);

  const reset = () => {
    setStep(0);
    setType(null);
    setWidth("120");
    setHeight("200");
    setGlass(null);
    setColor(null);
    setHardware(null);
  };

  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const sendConfiguration = () => {
    if (!config || !type || !glass || !color || !hardware) return;
    setSending(true);

    const typeData = TYPES.find((t) => t.id === type)!;
    const glassData = GLASSES.find((g) => g.id === glass)!;
    const colorData = COLORS.find((c) => c.id === color)!;
    const hardwareData = HARDWARES.find((h) => h.id === hardware)!;

    notifyBusiness({
      type: "configuracion",
      title: "Configuración de Mampara - El Proletario",
      fields: [
        { label: "Tipo", value: `${typeData.name} - ${typeData.desc}` },
        { label: "Medidas solicitadas", value: `${width} × ${height} cm` },
        { label: "Medidas a fabricar", value: `${config.billedW} × ${config.billedH} cm` },
        { label: "Área total", value: `${config.areaM2} m²` },
        { label: "Vidrio", value: `${glassData.name} (${glassData.thickness})` },
        { label: "Color de perfil", value: colorData.name },
        { label: "Herrajes", value: `${hardwareData.name} - ${hardwareData.desc}` },
      ],
    });

    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 800);
  };

  return (
    <section id="configurador" className="py-20 lg:py-28 bg-muted/30 relative overflow-hidden">
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-primary/15 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 -right-32 w-96 h-96 bg-accent/15 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative">
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/15 text-accent-foreground text-sm font-semibold mb-4">
            <Sparkles className="w-4 h-4" />
            Configurador interactivo
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Arma tu <span className="text-gradient-teal">mampara</span> paso a paso
          </h2>
          <p className="text-muted-foreground text-lg">
            Diseña tu mampara ideal eligiendo tipo, vidrio, color y herrajes. Al
            terminar, envías la configuración a nuestro WhatsApp para recibir tu
            cotización personalizada.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-6">
            {/* Stepper + content */}
            <div className="lg:col-span-3 glass-card rounded-3xl p-6 lg:p-8">
              {/* Progress */}
              <div className="flex items-center justify-between mb-8">
                {STEPS.map((label, i) => (
                  <div key={label} className="flex-1 flex flex-col items-center relative">
                    {i < STEPS.length - 1 && (
                      <div
                        className={cn(
                          "absolute top-4 left-1/2 w-full h-0.5 -z-0",
                          i < step ? "bg-primary" : "bg-border"
                        )}
                      />
                    )}
                    <div
                      className={cn(
                        "relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors",
                        i < step
                          ? "bg-primary text-primary-foreground border-primary"
                          : i === step
                          ? "bg-background border-primary text-primary"
                          : "bg-background border-border text-muted-foreground"
                      )}
                    >
                      {i < step ? <Check className="w-4 h-4" /> : i + 1}
                    </div>
                    <span
                      className={cn(
                        "text-[10px] mt-2 hidden sm:block",
                        i <= step ? "text-primary font-semibold" : "text-muted-foreground"
                      )}
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Step content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="min-h-[280px]"
                >
                  {step === 0 && (
                    <StepContainer title="¿Qué tipo de mampara necesitas?">
                      <div className="grid sm:grid-cols-2 gap-3">
                        {TYPES.map((t) => (
                          <OptionCard
                            key={t.id}
                            selected={type === t.id}
                            onClick={() => setType(t.id)}
                          >
                            <div className="text-3xl mb-2">{t.icon}</div>
                            <p className="font-bold mb-1">{t.name}</p>
                            <p className="text-xs text-muted-foreground">{t.desc}</p>
                            <p className="text-xs font-medium text-primary mt-2">
                              ✓ {t.benefit}
                            </p>
                          </OptionCard>
                        ))}
                      </div>
                    </StepContainer>
                  )}

                  {step === 1 && (
                    <StepContainer title="Ingresa las medidas (cm)">
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div>
                          <label className="text-sm font-medium block mb-2">Ancho (cm)</label>
                          <input
                            type="number"
                            value={width}
                            onChange={(e) => setWidth(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-border bg-card focus:outline-none focus:border-primary"
                            placeholder="120"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium block mb-2">Alto (cm)</label>
                          <input
                            type="number"
                            value={height}
                            onChange={(e) => setHeight(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-border bg-card focus:outline-none focus:border-primary"
                            placeholder="200"
                          />
                        </div>
                      </div>
                      {Number(width) > 0 && Number(height) > 0 && (
                        <div className="p-4 rounded-xl bg-primary/8 border border-primary/15">
                          <p className="text-sm">
                            <strong>Medida a fabricar:</strong>{" "}
                            {roundToFive(Number(width))} × {roundToFive(Number(height))} cm
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Aplicamos redondeo al múltiplo de 5 cm (regla del negocio).
                            El precio se calculará según tu configuración completa.
                          </p>
                        </div>
                      )}
                    </StepContainer>
                  )}

                  {step === 2 && (
                    <StepContainer title="Elige el vidrio">
                      <div className="space-y-3">
                        {GLASSES.map((g) => (
                          <OptionCard
                            key={g.id}
                            selected={glass === g.id}
                            onClick={() => setGlass(g.id)}
                            horizontal
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-bold flex items-center gap-2">
                                  {g.name}
                                  {g.popular && (
                                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/20 text-accent-foreground font-bold">
                                      MÁS PEDIDO
                                    </span>
                                  )}
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">
                                  Espesor {g.thickness} · {g.benefit}
                                </p>
                              </div>
                            </div>
                          </OptionCard>
                        ))}
                      </div>
                    </StepContainer>
                  )}

                  {step === 3 && (
                    <StepContainer title="Color del perfil de aluminio">
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {COLORS.map((c) => (
                          <OptionCard
                            key={c.id}
                            selected={color === c.id}
                            onClick={() => setColor(c.id)}
                          >
                            <div
                              className="w-12 h-12 mx-auto rounded-xl mb-2 border-2 border-white shadow"
                              style={{ background: c.hex }}
                            />
                            <p className="text-sm font-semibold">{c.name}</p>
                            <p className="text-[10px] text-muted-foreground mt-1">{c.desc}</p>
                          </OptionCard>
                        ))}
                      </div>
                    </StepContainer>
                  )}

                  {step === 4 && (
                    <StepContainer title="Tier de herrajes">
                      <div className="space-y-3">
                        {HARDWARES.map((h) => (
                          <OptionCard
                            key={h.id}
                            selected={hardware === h.id}
                            onClick={() => setHardware(h.id)}
                            horizontal
                          >
                            <div>
                              <p className="font-bold">{h.name}</p>
                              <p className="text-xs text-muted-foreground">{h.desc}</p>
                            </div>
                          </OptionCard>
                        ))}
                      </div>
                    </StepContainer>
                  )}

                  {step === 5 && config && type && glass && color && hardware && (
                    <StepContainer title="¡Tu mampara está lista!">
                      <div className="space-y-3">
                        <SummaryRow label="Tipo" value={TYPES.find((t) => t.id === type)!.name} />
                        <SummaryRow
                          label="Medidas"
                          value={`${width} × ${height} cm → ${config.billedW} × ${config.billedH} cm (${config.areaM2} m²)`}
                        />
                        <SummaryRow label="Vidrio" value={GLASSES.find((g) => g.id === glass)!.name} />
                        <SummaryRow label="Color de perfil" value={COLORS.find((c) => c.id === color)!.name} />
                        <SummaryRow label="Herrajes" value={HARDWARES.find((h) => h.id === hardware)!.name} />

                        <div className="pt-4 mt-4 border-t border-border">
                          <div className="p-4 rounded-xl bg-primary/8 border border-primary/15">
                            <p className="text-sm font-semibold text-primary mb-1">
                              💬 Cotización personalizada
                            </p>
                            <p className="text-sm text-muted-foreground">
                              El precio final se calcula según tu configuración,
                              ubicación y requerimientos. Envíanos tu diseño por
                              WhatsApp y recibe tu cotización en menos de 24 horas.
                            </p>
                          </div>
                        </div>
                      </div>
                    </StepContainer>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Nav buttons */}
              <div className="flex items-center justify-between mt-6 pt-6 border-t border-border">
                {step > 0 ? (
                  <Button
                    variant="ghost"
                    onClick={() => setStep((s) => s - 1)}
                    className="rounded-full"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Atrás
                  </Button>
                ) : <div />}

                <div className="flex gap-2">
                  {step === STEPS.length - 1 ? (
                    <>
                      <Button
                        variant="ghost"
                        onClick={reset}
                        className="rounded-full"
                      >
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Reiniciar
                      </Button>
                      <Button
                        onClick={sendConfiguration}
                        disabled={sending}
                        className="rounded-full bg-green-600 hover:bg-green-700"
                      >
                        {sending ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Enviando...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4 mr-2" />
                            Solicitar cotización
                          </>
                        )}
                      </Button>
                    </>
                  ) : (
                    <Button
                      onClick={() => canAdvance && setStep((s) => s + 1)}
                      disabled={!canAdvance}
                      className="rounded-full"
                    >
                      Continuar
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Live preview */}
            <div className="lg:col-span-2">
              <div className="sticky top-24 rounded-3xl bg-gradient-to-br from-primary to-primary/85 text-primary-foreground p-6 shadow-xl">
                <p className="text-sm opacity-80 mb-2">Vista previa en vivo</p>
                <h3 className="text-lg font-bold mb-4">Tu mampara</h3>

                {/* Visual preview */}
                <div className="relative aspect-[4/5] rounded-2xl bg-white/10 backdrop-blur p-4 mb-4 overflow-hidden">
                  <div
                    className="absolute inset-4 rounded-lg border-4 transition-colors"
                    style={{
                      borderColor: color ? COLORS.find((c) => c.id === color)?.hex : "rgba(255,255,255,0.4)",
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-white/10 to-white/20 backdrop-blur-sm" />

                    {type === "corrediza" && (
                      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-3 h-12 rounded-l bg-white/40" />
                    )}
                    {type === "abatible" && (
                      <div className="absolute top-1/2 left-2 -translate-y-1/2 w-2 h-2 rounded-full bg-white/60" />
                    )}
                    {type === "walk-in" && (
                      <div className="absolute inset-y-0 right-0 w-1/4 bg-background/30" />
                    )}
                  </div>

                  <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[10px] font-mono opacity-90">
                    {width}cm
                  </div>
                  <div className="absolute top-1/2 -translate-y-1/2 right-1 text-[10px] font-mono opacity-90 [writing-mode:vertical-rl]">
                    {height}cm
                  </div>
                </div>

                {/* Summary chips */}
                <div className="space-y-2 mb-4">
                  <ChipPreview label="Tipo" value={type ? TYPES.find((t) => t.id === type)?.name : "—"} />
                  <ChipPreview label="Vidrio" value={glass ? GLASSES.find((g) => g.id === glass)?.name : "—"} />
                  <ChipPreview label="Color" value={color ? COLORS.find((c) => c.id === color)?.name : "—"} />
                  <ChipPreview label="Herrajes" value={hardware ? HARDWARES.find((h) => h.id === hardware)?.name : "—"} />
                </div>

                {/* Quote callout instead of price */}
                <div className="rounded-xl bg-white/10 backdrop-blur p-4">
                  <p className="text-xs opacity-80 mb-1">📋 Cotización a medida</p>
                  <p className="text-sm font-semibold">
                    El precio se calcula según tu configuración
                  </p>
                  <p className="text-xs opacity-75 mt-1">
                    Respuesta garantizada en menos de 24 horas
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function StepContainer({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-lg font-bold mb-4">{title}</h3>
      {children}
    </div>
  );
}

function OptionCard({
  selected,
  onClick,
  children,
  horizontal = false,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
  horizontal?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative rounded-xl border-2 p-4 text-left transition-all",
        selected
          ? "border-primary bg-primary/5 shadow-md"
          : "border-border hover:border-primary/40",
        horizontal && "w-full"
      )}
    >
      {children}
      {selected && (
        <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
          <Check className="w-4 h-4" />
        </div>
      )}
    </button>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-border last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold text-right">{value}</span>
    </div>
  );
}

function ChipPreview({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="opacity-70">{label}:</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
