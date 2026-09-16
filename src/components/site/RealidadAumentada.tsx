"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "./Reveal";
import { Button } from "@/components/ui/button";
import { BUSINESS } from "@/lib/business";
import {
  Camera,
  CameraOff,
  X,
  Maximize2,
  Smartphone,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

type GlassPreview = "catedral" | "reflejante" | "incoloro" | "bronce" | "acido" | "espejo";

const GLASS_PREVIEWS: { id: GlassPreview; name: string; overlay: string; desc: string }[] = [
  {
    id: "incoloro",
    name: "Incoloro",
    overlay: "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(200,230,255,0.1) 100%)",
    desc: "Vidrio transparente clásico",
  },
  {
    id: "catedral",
    name: "Catedral",
    overlay: "linear-gradient(135deg, rgba(255,255,255,0.3) 0%, rgba(220,240,230,0.25) 100%)",
    desc: "Privacidad con textura",
  },
  {
    id: "reflejante",
    name: "Reflejante",
    overlay: "linear-gradient(135deg, rgba(80,130,180,0.35) 0%, rgba(40,80,120,0.4) 100%)",
    desc: "Control solar",
  },
  {
    id: "bronce",
    name: "Bronce",
    overlay: "linear-gradient(135deg, rgba(150,100,50,0.4) 0%, rgba(80,50,30,0.45) 100%)",
    desc: "Elegante y cálido",
  },
  {
    id: "acido",
    name: "Ácido",
    overlay: "linear-gradient(135deg, rgba(220,220,220,0.5) 0%, rgba(200,200,200,0.45) 100%)",
    desc: "Mate moderno",
  },
  {
    id: "espejo",
    name: "Espejo",
    overlay: "linear-gradient(135deg, rgba(180,200,210,0.7) 0%, rgba(220,230,235,0.65) 100%)",
    desc: "Reflejo total",
  },
];

export function RealidadAumentada() {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string>("");
  const [selectedGlass, setSelectedGlass] = useState<GlassPreview>("incoloro");
  const [facingMode, setFacingMode] = useState<"environment" | "user">("environment");
  const videoRef = useRef<HTMLVideoElement>(null);

  const startCamera = async () => {
    setError("");
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode },
        audio: false,
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      setError(
        "No se pudo acceder a la cámara. Asegúrate de dar permiso y usar HTTPS. En PC puedes subir una foto de tu baño/ventana."
      );
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  };

  const toggleCamera = () => {
    stopCamera();
    setFacingMode((f) => (f === "environment" ? "user" : "environment"));
    setTimeout(startCamera, 300);
  };

  const currentGlass = GLASS_PREVIEWS.find((g) => g.id === selectedGlass)!;

  return (
    <section id="realidad-aumentada" className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-primary/15 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 -right-32 w-96 h-96 bg-accent/15 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative">
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/15 text-accent-foreground text-sm font-semibold mb-4">
            <Sparkles className="w-4 h-4" />
            Realidad aumentada
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Visualiza vidrios en <span className="text-gradient-teal">tu espacio</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Activa la cámara de tu celular y prueba cómo se vería cada tipo de vidrio
            en tu baño, ventana o espacio. Una experiencia visual antes de comprar.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="max-w-4xl mx-auto">
            <div className="rounded-3xl border border-border bg-card p-6 lg:p-8 shadow-xl">
              <div className="grid lg:grid-cols-2 gap-6 items-center">
                {/* Visual */}
                <div className="relative">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-foreground/5 relative border-4 border-dashed border-border">
                    {/* Demo background (sin cámara) */}
                    {!stream && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                        <Camera className="w-12 h-12 text-muted-foreground/60 mb-3" />
                        <p className="text-sm font-medium mb-1">Vista previa de la cámara</p>
                        <p className="text-xs text-muted-foreground">
                          Activa la cámara para ver el efecto en tiempo real sobre tu espacio
                        </p>
                      </div>
                    )}

                    {/* Video stream */}
                    {stream && (
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    )}

                    {/* Glass overlay */}
                    {stream && (
                      <div
                        className="absolute inset-0 pointer-events-none transition-all"
                        style={{ background: currentGlass.overlay }}
                      >
                        {/* Glass reflection effect */}
                        <div
                          className="absolute inset-0 opacity-50"
                          style={{
                            background:
                              "linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)",
                          }}
                        />
                      </div>
                    )}

                    {/* Label */}
                    {stream && (
                      <div className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur text-white text-xs font-bold">
                        {currentGlass.name}
                      </div>
                    )}
                  </div>

                  {/* Camera controls */}
                  <div className="flex gap-2 mt-4">
                    {!stream ? (
                      <Button onClick={startCamera} className="flex-1 rounded-full">
                        <Camera className="w-4 h-4 mr-2" />
                        Activar cámara
                      </Button>
                    ) : (
                      <>
                        <Button onClick={stopCamera} variant="outline" className="flex-1 rounded-full">
                          <CameraOff className="w-4 h-4 mr-2" />
                          Detener
                        </Button>
                        <Button onClick={toggleCamera} variant="outline" className="rounded-full">
                          <RotateCcw className="w-4 h-4" />
                        </Button>
                      </>
                    )}
                  </div>

                  {error && (
                    <p className="text-xs text-destructive mt-3">{error}</p>
                  )}
                </div>

                {/* Glass selector */}
                <div>
                  <h3 className="font-bold text-lg mb-1">Elige un vidrio para probar</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Toca cada opción para ver el efecto en tu cámara
                  </p>

                  <div className="grid grid-cols-2 gap-2 mb-5">
                    {GLASS_PREVIEWS.map((glass) => (
                      <button
                        key={glass.id}
                        onClick={() => setSelectedGlass(glass.id)}
                        className={cn(
                          "rounded-xl p-3 text-left border-2 transition-all",
                          selectedGlass === glass.id
                            ? "border-primary bg-primary/5 shadow-md"
                            : "border-border hover:border-primary/40"
                        )}
                      >
                        <div
                          className="w-full h-8 rounded-md mb-2 border border-border"
                          style={{ background: glass.overlay }}
                        />
                        <p className="text-sm font-semibold">{glass.name}</p>
                        <p className="text-[10px] text-muted-foreground">{glass.desc}</p>
                      </button>
                    ))}
                  </div>

                  <div className="rounded-xl bg-muted/50 p-4">
                    <p className="text-xs font-medium mb-1.5">📱 Cómo usar</p>
                    <ol className="text-xs text-muted-foreground space-y-1 list-decimal list-inside">
                      <li>Activa la cámara (necesitas dar permiso)</li>
                      <li>Apunta a tu baño, ventana o espacio</li>
                      <li>Cambia entre vidrios para ver el efecto</li>
                      <li>Quando te guste uno, solicita cotización</li>
                    </ol>
                  </div>

                  <Button asChild className="w-full mt-4 rounded-full">
                    <a href="#contacto">Cotizar este vidrio</a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Note */}
            <p className="text-center text-xs text-muted-foreground mt-4 max-w-xl mx-auto">
              💡 La cámara funciona solo en HTTPS (necesario para publicar en Vercel).
              Esta es una simulación visual, no una medición real. Para cotización exacta
              solicita medición técnica gratuita.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
