"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "./Reveal";
import { CreditCard, Copy, Check, Smartphone, ShieldCheck } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export function PaymentsSection() {
  const [active, setActive] = useState<"yape" | "plin">("yape");
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const current = active === "yape" ? BUSINESS.yape : BUSINESS.plin;

  const copyNumber = () => {
    navigator.clipboard.writeText(current.number);
    setCopied(true);
    toast({
      title: "Número copiado",
      description: `Número de ${active.toUpperCase()} copiado al portapapeles.`,
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="pagos" className="py-20 lg:py-28 bg-muted/30 relative overflow-hidden">
      <div className="absolute top-1/2 -left-32 w-96 h-96 bg-primary/15 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 -right-32 w-96 h-96 bg-accent/15 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-4 relative">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            <CreditCard className="w-4 h-4" />
            Métodos de pago
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Paga fácil con <span className="text-gradient-teal">Yape o Plin</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Aceptamos efectivo, transferencias, tarjetas y pagos móviles. Escanea
            el QR o copia nuestro número para pagar desde tu celular.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="max-w-4xl mx-auto grid lg:grid-cols-2 gap-6 items-center">
            {/* QR card */}
            <div className="rounded-3xl border border-border bg-card p-8 shadow-xl">
              {/* Tabs */}
              <div className="flex gap-2 mb-6">
                <button
                  onClick={() => setActive("yape")}
                  className={cn(
                    "flex-1 py-3 rounded-xl font-bold text-sm transition-all",
                    active === "yape"
                      ? "bg-[#7B2CBE] text-white shadow-md"
                      : "bg-muted text-muted-foreground hover:bg-muted/70"
                  )}
                >
                  Yape
                </button>
                <button
                  onClick={() => setActive("plin")}
                  className={cn(
                    "flex-1 py-3 rounded-xl font-bold text-sm transition-all",
                    active === "plin"
                      ? "bg-[#00C1DE] text-white shadow-md"
                      : "bg-muted text-muted-foreground hover:bg-muted/70"
                  )}
                >
                  Plin
                </button>
              </div>

              {/* QR (generated as SVG) */}
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "p-4 rounded-2xl transition-colors",
                    active === "yape" ? "bg-[#7B2CBE]/5" : "bg-[#00C1DE]/5"
                  )}
                >
                  <QRCodePattern
                    color={active === "yape" ? "#7B2CBE" : "#00C1DE"}
                  />
                </div>

                <div className="mt-6 text-center">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
                    {active === "yape" ? "Yapea a" : "Plin a"}
                  </p>
                  <p className="text-2xl font-bold mb-1">{BUSINESS.phoneDisplay}</p>
                  <p className="text-sm text-muted-foreground">{current.name}</p>
                </div>

                <button
                  onClick={copyNumber}
                  className={cn(
                    "mt-5 flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors",
                    copied
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted hover:bg-muted/70"
                  )}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" /> Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" /> Copiar número
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Info */}
            <div className="space-y-4">
              <div className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Pago móvil en segundos</h3>
                    <p className="text-sm text-muted-foreground">
                      Abre Yape o Plin, escanea el QR o ingresa el número. Envía
                      el comprobante por WhatsApp y listo.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Todos los medios de pago</h3>
                    <ul className="text-sm text-muted-foreground space-y-1.5">
                      <li>✓ Efectivo (soles y dólares)</li>
                      <li>✓ Transferencias bancarias (BCP, Interbank, BBVA)</li>
                      <li>✓ Tarjetas de crédito y débito</li>
                      <li>✓ Yape y Plin</li>
                      <li>✓ Pago diferido 50/50 en proyectos grandes</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Pago seguro</h3>
                    <p className="text-sm text-muted-foreground">
                      Emitimos boleta o factura con cada pago. Tu dinero y tu
                      proyecto están respaldados por nuestra trayectoria de
                      más de {BUSINESS.stats.yearsExperience} años en Huaraz.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Decorative QR pattern (not a real QR but visual representation)
function QRCodePattern({ color }: { color: string }) {
  // Use deterministic pattern based on phone number
  const pattern = [];
  const size = 21;
  const seed = "944900250";

  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      // Corner squares
      if (
        (i < 7 && j < 7) ||
        (i < 7 && j >= size - 7) ||
        (i >= size - 7 && j < 7)
      ) {
        // Skip - drawn separately
        continue;
      }
      // Use seed for deterministic pattern
      const hash = (seed.charCodeAt((i * j) % seed.length) + i + j) % 7;
      if (hash < 3) {
        pattern.push(
          <rect
            key={`${i}-${j}`}
            x={j * 8 + 2}
            y={i * 8 + 2}
            width={7}
            height={7}
            fill={color}
          />
        );
      }
    }
  }

  return (
    <svg
      width="180"
      height="180"
      viewBox="0 0 180 180"
      className="rounded-lg bg-white p-2"
      aria-label={`Código QR de ${color === "#7B2CBE" ? "Yape" : "Plin"}`}
    >
      <rect width="180" height="180" fill="white" />
      {/* Corner markers */}
      {[
        [0, 0],
        [144, 0],
        [0, 144],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x + 8} y={y + 8} width="56" height="56" fill={color} />
          <rect x={x + 16} y={y + 16} width="40" height="40" fill="white" />
          <rect x={x + 24} y={y + 24} width="24" height="24" fill={color} />
        </g>
      ))}
      {/* Pattern */}
      {pattern}
      {/* Center logo placeholder */}
      <rect x="76" y="76" width="28" height="28" fill="white" />
      <circle cx="90" cy="90" r="10" fill={color} />
    </svg>
  );
}
