"use client";

import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { MapPin, Navigation, Clock, Phone, Map as MapIcon, Landmark, Mountain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BUSINESS, MAPS_URL, MAPS_EMBED } from "@/lib/business";

const DIRECTIONS = [
  {
    from: "Plaza de Armas de Huaraz",
    instructions: "Camina 2 cuadras hacia el este por el Jr. José de la Mar. Llegarás directo a nuestro local.",
    duration: "5 min caminando",
  },
  {
    from: "Terminal terrestre de Huaraz",
    instructions: "Toma un taxi (S/ 5-8) o camina 15 minutos hacia el centro por la Av. Tarapacá.",
    duration: "10 min en taxi",
  },
  {
    from: "Desde Carhuaz / Yungay / Caraz",
    instructions: "Toma un bus hacia Huaraz (1-2 horas). Baja en el centro y camina o toma taxi corto.",
    duration: "1-2 horas",
  },
];

const LANDMARKS = [
  { icon: Landmark, name: "Plaza de Armas", distance: "2 cuadras" },
  { icon: Mountain, name: "Cordillera Blanca", distance: "Vista panorámica" },
  { icon: MapIcon, name: "Mercado Central", distance: "3 cuadras" },
];

export function MapSection() {
  return (
    <section id="mapa" className="py-20 lg:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Visítanos
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Cómo <span className="text-gradient-teal">llegar</span> a nuestro local
          </h2>
          <p className="text-muted-foreground text-lg">
            Estamos en el corazón de Huaraz. Te esperamos de Lunes a Sábado de
            8:00 am a 8:00 pm.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Map */}
          <Reveal>
            <div className="rounded-3xl overflow-hidden border border-border shadow-sm h-full min-h-[400px]">
              <iframe
                src={MAPS_EMBED}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de Vidrios y Aluminios El Proletario en Huaraz"
              />
            </div>
          </Reveal>

          {/* Info & directions */}
          <Reveal delay={0.1}>
            <div className="flex flex-col gap-6 h-full">
              {/* Address card */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      Dirección
                    </p>
                    <p className="font-bold text-lg">{BUSINESS.address}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {BUSINESS.location.referencia}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Horario</p>
                      <p className="font-medium">{BUSINESS.hours}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="w-4 h-4 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Teléfono</p>
                      <p className="font-medium">{BUSINESS.phoneDisplay}</p>
                    </div>
                  </div>
                </div>

                <Button asChild className="w-full mt-5 rounded-full">
                  <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                    <Navigation className="w-4 h-4 mr-2" />
                    Cómo llegar en Google Maps
                  </a>
                </Button>
              </div>

              {/* Landmarks */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <p className="font-semibold mb-3">Puntos de referencia cerca</p>
                <div className="space-y-2">
                  {LANDMARKS.map((landmark) => (
                    <div
                      key={landmark.name}
                      className="flex items-center justify-between text-sm"
                    >
                      <div className="flex items-center gap-2">
                        <landmark.icon className="w-4 h-4 text-primary" />
                        <span>{landmark.name}</span>
                      </div>
                      <span className="text-muted-foreground">{landmark.distance}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Directions from key points */}
        <Reveal delay={0.2}>
          <div className="max-w-4xl mx-auto mt-12">
            <h3 className="text-xl font-bold mb-6 text-center">
              Indicaciones desde puntos clave
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              {DIRECTIONS.map((dir) => (
                <motion.div
                  key={dir.from}
                  whileHover={{ y: -3 }}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <p className="font-bold mb-2 flex items-center gap-2">
                    <Navigation className="w-4 h-4 text-primary" />
                    {dir.from}
                  </p>
                  <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                    {dir.instructions}
                  </p>
                  <span className="inline-block text-xs font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                    {dir.duration}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
