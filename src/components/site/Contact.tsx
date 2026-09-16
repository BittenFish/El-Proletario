"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, MessageCircle, FileSpreadsheet } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { BUSINESS, MAPS_URL } from "@/lib/business";
import { notifyBusiness } from "@/lib/notifications";

const CONTACT_INFO = [
  {
    icon: Phone,
    label: "Llámanos",
    value: BUSINESS.phoneDisplay,
    href: `tel:${BUSINESS.phoneRaw}`,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: BUSINESS.phoneDisplay,
    href: BUSINESS.whatsappUrl,
  },
  {
    icon: Mail,
    label: "Email",
    value: BUSINESS.email,
    href: `mailto:${BUSINESS.email}`,
  },
  {
    icon: MapPin,
    label: "Visítanos",
    value: BUSINESS.address,
    href: MAPS_URL,
  },
  {
    icon: Clock,
    label: "Horario",
    value: BUSINESS.hours,
    href: null,
  },
];

const PROJECT_TYPES = [
  "Mampara de baño",
  "Ventana de aluminio",
  "Puerta de cristal",
  "Baranda de cristal",
  "Espejo decorativo",
  "División de vidrio",
  "Acrílico / Policarbonato",
  "Cuadro de aluminio",
  "Compra de aluminios (mayor/menor)",
  "Accesorios",
  "Proyecto comercial / B2B",
  "Otro",
];

// Leads storage (localStorage-based for demo)
const LEADS_KEY = "el_proletario_leads";

interface Lead {
  timestamp: string;
  nombre: string;
  telefono: string;
  email: string;
  tipo: string;
  distrito: string;
  mensaje: string;
}

function saveLead(lead: Lead) {
  if (typeof window === "undefined") return;
  const existing = JSON.parse(localStorage.getItem(LEADS_KEY) || "[]");
  existing.push(lead);
  localStorage.setItem(LEADS_KEY, JSON.stringify(existing));
}

function exportLeadsToExcel() {
  if (typeof window === "undefined") return;
  const leads: Lead[] = JSON.parse(localStorage.getItem(LEADS_KEY) || "[]");
  if (leads.length === 0) {
    alert("No hay cotizaciones guardadas todavía.");
    return;
  }

  // Generate CSV (Excel-compatible)
  const headers = ["Fecha", "Nombre", "Teléfono", "Email", "Tipo de proyecto", "Distrito", "Mensaje"];
  const rows = leads.map((l) => [
    l.timestamp,
    l.nombre,
    l.telefono,
    l.email,
    l.tipo,
    l.distrito,
    l.mensaje,
  ]);

  const csvContent =
    "\uFEFF" + // BOM for Excel UTF-8
    [headers, ...rows]
      .map((row) =>
        row
          .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `cotizaciones_el_proletario_${new Date().toISOString().split("T")[0]}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function Contact() {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  // Load lead count on mount using lazy initial state
  const [leadCount, setLeadCount] = useState<number>(() => {
    if (typeof window === "undefined") return 0;
    try {
      const leads = JSON.parse(localStorage.getItem(LEADS_KEY) || "[]");
      return Array.isArray(leads) ? leads.length : 0;
    } catch {
      return 0;
    }
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const lead: Lead = {
      timestamp: new Date().toLocaleString("es-PE"),
      nombre: String(formData.get("nombre") || ""),
      telefono: String(formData.get("telefono") || ""),
      email: String(formData.get("email") || ""),
      tipo: String(formData.get("tipo") || ""),
      distrito: String(formData.get("distrito") || ""),
      mensaje: String(formData.get("mensaje") || ""),
    };

    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));

    // Save lead locally
    saveLead(lead);
    setLeadCount((c) => c + 1);

    // Enviar notificación al negocio vía WhatsApp
    // (se abre WhatsApp con mensaje pre-armado, el cliente solo da "Send")
    notifyBusiness({
      type: "cotizacion",
      title: "Nueva Cotización - El Proletario",
      fields: [
        { label: "Nombre", value: lead.nombre },
        { label: "Teléfono", value: lead.telefono },
        { label: "Email", value: lead.email || "No especificado" },
        { label: "Tipo de proyecto", value: lead.tipo },
        { label: "Zona", value: lead.distrito || "No especificado" },
        { label: "Mensaje", value: lead.mensaje || "Sin mensaje" },
      ],
    });

    setSubmitting(false);
    setSubmitted(true);
    toast({
      title: "¡Cotización enviada!",
      description: "Te contactaremos en menos de 24 horas.",
    });
  };

  return (
    <section id="contacto" className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-glass-radial opacity-50" />
      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left: info */}
          <Reveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              Solicita tu cotización
            </span>
            <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
              Cuéntanos sobre tu <span className="text-gradient-teal">proyecto</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Completa el formulario y recibe una propuesta personalizada en
              menos de 24 horas. Sin compromiso, sin costo. Visita técnica
              gratuita en Huaraz y alrededores.
            </p>

            <div className="space-y-3">
              {CONTACT_INFO.map((info) => {
                const content = (
                  <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-muted/60 transition-colors group">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <info.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted-foreground">
                        {info.label}
                      </p>
                      <p className="font-medium">{info.value}</p>
                    </div>
                  </div>
                );
                return info.href ? (
                  <a
                    key={info.label}
                    href={info.href}
                    target={info.href.startsWith("http") ? "_blank" : undefined}
                    rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="block"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={info.label}>{content}</div>
                );
              })}
            </div>

            {/* Trust card */}
            <div className="mt-6 p-5 rounded-2xl border border-border bg-card">
              <p className="text-sm font-medium mb-2 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                Respuesta garantizada en 24h
              </p>
              <p className="text-sm text-muted-foreground">
                Si no te contactamos en 24 horas, tu cotización incluye 10% de
                descuento adicional.
              </p>
            </div>

            {/* Leads counter & export (admin-style) */}
            {leadCount > 0 && (
              <div className="mt-4 p-4 rounded-2xl bg-primary/5 border border-primary/20 flex items-center justify-between">
                <div className="text-sm">
                  <p className="font-semibold text-primary">{leadCount} cotización{leadCount !== 1 ? "es" : ""} recibida{leadCount !== 1 ? "s" : ""}</p>
                  <p className="text-muted-foreground text-xs">en este dispositivo</p>
                </div>
                <button
                  onClick={exportLeadsToExcel}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-card border border-border hover:border-primary/40 text-sm font-medium transition-colors"
                >
                  <FileSpreadsheet className="w-4 h-4 text-primary" />
                  Exportar
                </button>
              </div>
            )}
          </Reveal>

          {/* Right: form */}
          <Reveal delay={0.1}>
            <div className="glass-card rounded-3xl p-6 lg:p-8 shadow-xl">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">¡Gracias!</h3>
                  <p className="text-muted-foreground mb-6">
                    Hemos recibido tu solicitud. Nuestro equipo la recibió y te
                    contactaremos en menos de 24 horas para darte tu cotización
                    personalizada.
                  </p>
                  <Button
                    onClick={() => setSubmitted(false)}
                    variant="outline"
                    className="rounded-full"
                  >
                    Enviar otra solicitud
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="nombre">Nombre completo *</Label>
                      <Input
                        id="nombre"
                        name="nombre"
                        required
                        placeholder="Juan Pérez"
                        className="rounded-xl h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="telefono">Teléfono / WhatsApp *</Label>
                      <Input
                        id="telefono"
                        name="telefono"
                        required
                        placeholder="937 339 125"
                        className="rounded-xl h-11"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="juan@email.com"
                      className="rounded-xl h-11"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="tipo">Tipo de proyecto *</Label>
                      <Select required name="tipo">
                        <SelectTrigger id="tipo" className="rounded-xl h-11">
                          <SelectValue placeholder="Selecciona..." />
                        </SelectTrigger>
                        <SelectContent>
                          {PROJECT_TYPES.map((t) => (
                            <SelectItem key={t} value={t}>
                              {t}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="distrito">Distrito / Zona</Label>
                      <Input
                        id="distrito"
                        name="distrito"
                        placeholder="Huaraz, Carhuaz, Yungay..."
                        className="rounded-xl h-11"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mensaje">Cuéntanos tu proyecto</Label>
                    <Textarea
                      id="mensaje"
                      name="mensaje"
                      rows={4}
                      placeholder="Ej: Necesito una mampara para ducha de 1.20m x 2.00m..."
                      className="rounded-xl resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={submitting}
                    className="w-full rounded-full h-12 text-base font-semibold shadow-md"
                  >
                    {submitting ? (
                      "Enviando..."
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Enviar y recibir cotización
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    Al enviar aceptas recibir comunicaciones de {BUSINESS.shortName}.
                    No compartimos tus datos. Tu solicitud se envía directamente a
                    nuestro equipo.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
