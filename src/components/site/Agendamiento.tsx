"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "./Reveal";
import { Button } from "@/components/ui/button";
import { BUSINESS } from "@/lib/business";
import { notifyBusiness } from "@/lib/notifications";
import {
  Calendar,
  Clock,
  MapPin,
  User,
  Phone,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Send,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const APPOINTMENT_KEY = "el_proletario_appointments";

interface Appointment {
  date: string;
  time: string;
  name: string;
  phone: string;
  zone: string;
  projectType: string;
  notes: string;
  createdAt: string;
}

// Generar próximos 14 días disponibles (excluyendo domingos)
function getAvailableDays(): Date[] {
  const days: Date[] = [];
  const today = new Date();
  let count = 0;
  let offset = 1;

  while (count < 14 && offset < 30) {
    const date = new Date(today);
    date.setDate(today.getDate() + offset);
    // Skip Sundays (0)
    if (date.getDay() !== 0) {
      days.push(date);
      count++;
    }
    offset++;
  }
  return days;
}

const TIME_SLOTS = [
  "08:00 - 09:00",
  "09:00 - 10:00",
  "10:00 - 11:00",
  "11:00 - 12:00",
  "14:00 - 15:00",
  "15:00 - 16:00",
  "16:00 - 17:00",
  "17:00 - 18:00",
  "18:00 - 19:00",
];

const ZONES = [
  "Huaraz Centro",
  "Huaraz alrededores",
  "Carhuaz",
  "Yungay",
  "Caraz",
  "Recuay",
  "Otra zona de Áncash",
];

const PROJECT_TYPES = [
  "Mampara de baño",
  "Ventana de aluminio",
  "Puerta de cristal",
  "Baranda",
  "Espejo",
  "División de vidrio",
  "Acrílico / Policarbonato",
  "Compra de materiales",
  "Proyecto comercial",
  "Otro",
];

export function Agendamiento() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    zone: ZONES[0],
    projectType: PROJECT_TYPES[0],
    notes: "",
  });
  const [confirmed, setConfirmed] = useState(false);
  const [sending, setSending] = useState(false);

  const availableDays = useMemo(() => getAvailableDays(), []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("es-PE", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
  };

  const formatDateLong = (date: Date) => {
    return date.toLocaleDateString("es-PE", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const canConfirm = selectedDate && selectedTime && form.name && form.phone;

  const confirmAppointment = () => {
    if (!canConfirm || !selectedDate) return;
    setSending(true);

    const appointment: Appointment = {
      date: selectedDate.toISOString(),
      time: selectedTime,
      name: form.name,
      phone: form.phone,
      zone: form.zone,
      projectType: form.projectType,
      notes: form.notes,
      createdAt: new Date().toISOString(),
    };

    // Guardar en localStorage
    try {
      const existing = JSON.parse(localStorage.getItem(APPOINTMENT_KEY) || "[]");
      existing.push(appointment);
      localStorage.setItem(APPOINTMENT_KEY, JSON.stringify(existing));
    } catch {}

    // Enviar notificación vía WhatsApp
    notifyBusiness({
      type: "cita",
      title: "Nueva Cita - Medición Técnica El Proletario",
      fields: [
        { label: "Fecha", value: formatDateLong(selectedDate) },
        { label: "Horario", value: selectedTime },
        { label: "Nombre", value: form.name },
        { label: "Teléfono", value: form.phone },
        { label: "Zona", value: form.zone },
        { label: "Tipo de proyecto", value: form.projectType },
        { label: "Notas", value: form.notes || "Sin notas" },
      ],
    });

    setTimeout(() => {
      setSending(false);
      setConfirmed(true);
    }, 800);
  };

  const reset = () => {
    setSelectedDate(null);
    setSelectedTime("");
    setForm({
      name: "",
      phone: "",
      zone: ZONES[0],
      projectType: PROJECT_TYPES[0],
      notes: "",
    });
    setConfirmed(false);
  };

  return (
    <section id="agendamiento" className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-glass-radial opacity-40" />
      <div className="container mx-auto px-4 relative">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/15 text-accent-foreground text-sm font-semibold mb-4">
            <Calendar className="w-4 h-4" />
            Agendamiento online
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Agenda tu <span className="text-gradient-teal">medición técnica</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Sin costo. Selecciona día y hora para que uno de nuestros técnicos
            visite tu proyecto en Huaraz o alrededores. Confirmación inmediata.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              {!confirmed ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid lg:grid-cols-2 gap-6"
                >
                  {/* Calendar */}
                  <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-primary" />
                      1. Selecciona el día
                    </h3>
                    <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                      {availableDays.map((day) => {
                        const isSelected =
                          selectedDate?.toDateString() === day.toDateString();
                        return (
                          <button
                            key={day.toISOString()}
                            onClick={() => setSelectedDate(day)}
                            className={cn(
                              "p-2 rounded-xl text-center transition-all border-2",
                              isSelected
                                ? "bg-primary text-primary-foreground border-primary shadow-md"
                                : "bg-background border-border hover:border-primary/40"
                            )}
                          >
                            <div className="text-[10px] uppercase font-bold opacity-80">
                              {day.toLocaleDateString("es-PE", { weekday: "short" })}
                            </div>
                            <div className="text-sm font-bold">{day.getDate()}</div>
                            <div className="text-[10px] opacity-80">
                              {day.toLocaleDateString("es-PE", { month: "short" })}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {selectedDate && (
                      <>
                        <h4 className="font-semibold text-sm mt-6 mb-3 flex items-center gap-2">
                          <Clock className="w-4 h-4 text-primary" />
                          2. Selecciona el horario
                        </h4>
                        <div className="grid grid-cols-3 gap-2">
                          {TIME_SLOTS.map((time) => (
                            <button
                              key={time}
                              onClick={() => setSelectedTime(time)}
                              className={cn(
                                "px-2 py-2 rounded-lg text-xs font-medium transition-all border",
                                selectedTime === time
                                  ? "bg-primary text-primary-foreground border-primary"
                                  : "bg-background border-border hover:border-primary/40"
                              )}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </>
                    )}
                  </div>

                  {/* Form */}
                  <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                      <User className="w-5 h-5 text-primary" />
                      3. Tus datos
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs font-medium block mb-1">Nombre completo *</label>
                        <input
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Juan Pérez"
                          className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:border-primary"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium block mb-1">Teléfono / WhatsApp *</label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="937 339 125"
                          className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:border-primary"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium block mb-1">Zona</label>
                        <select
                          value={form.zone}
                          onChange={(e) => setForm({ ...form, zone: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:border-primary"
                        >
                          {ZONES.map((z) => (
                            <option key={z} value={z}>{z}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-xs font-medium block mb-1">Tipo de proyecto</label>
                        <select
                          value={form.projectType}
                          onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:border-primary"
                        >
                          {PROJECT_TYPES.map((p) => (
                            <option key={p} value={p}>{p}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-xs font-medium block mb-1">Notas (opcional)</label>
                        <textarea
                          value={form.notes}
                          onChange={(e) => setForm({ ...form, notes: e.target.value })}
                          placeholder="Dirección exacta, referencias, etc."
                          rows={2}
                          className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:border-primary resize-none"
                        />
                      </div>
                    </div>

                    <Button
                      onClick={confirmAppointment}
                      disabled={!canConfirm || sending}
                      className="w-full mt-5 rounded-full bg-green-600 hover:bg-green-700"
                    >
                      {sending ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Confirmando...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Confirmar cita
                        </>
                      )}
                    </Button>

                    <p className="text-xs text-muted-foreground text-center mt-3">
                      Al confirmar, la cita se envía directamente al negocio
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="confirmed"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-3xl bg-gradient-to-br from-primary to-primary/85 text-primary-foreground p-8 lg:p-12 shadow-2xl text-center max-w-xl mx-auto"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.2, type: "spring" }}
                    className="w-20 h-20 mx-auto rounded-full bg-white/15 flex items-center justify-center mb-4"
                  >
                    <CheckCircle2 className="w-10 h-10" />
                  </motion.div>
                  <h3 className="text-2xl lg:text-3xl font-bold mb-3">¡Cita confirmada!</h3>
                  <p className="opacity-90 mb-6">
                    Tu medición técnica gratuita está agendada para:
                  </p>
                  <div className="rounded-2xl bg-white/10 backdrop-blur p-5 mb-6">
                    <p className="text-lg font-bold capitalize">
                      {selectedDate && formatDateLong(selectedDate)}
                    </p>
                    <p className="opacity-90">{selectedTime}</p>
                    <p className="text-sm opacity-80 mt-2">📍 {form.zone}</p>
                  </div>
                  <p className="text-sm opacity-90 mb-6">
                    Te contactaremos al {form.phone} para confirmar la cita.
                    Si necesitas reprogramar, escríbenos.
                  </p>
                  <Button
                    onClick={reset}
                    variant="outline"
                    className="rounded-full bg-transparent border-white text-white hover:bg-white/10 hover:text-white"
                  >
                    Agendar otra cita
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
