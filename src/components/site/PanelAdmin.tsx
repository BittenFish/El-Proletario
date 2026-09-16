"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "./Reveal";
import {
  LayoutDashboard,
  Users,
  Calendar,
  ShoppingCart,
  FileText,
  Lock,
  Eye,
  EyeOff,
  Download,
  Trash2,
  Phone,
  MapPin,
  Clock,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BUSINESS } from "@/lib/business";
import { cn } from "@/lib/utils";

const LEADS_KEY = "el_proletario_leads";
const APPOINTMENTS_KEY = "el_proletario_appointments";
const ADMIN_PASSWORD = "elproletario2026"; // Cambia esta contraseña
const AUTH_KEY = "el_proletario_admin_auth";

interface Lead {
  timestamp: string;
  nombre: string;
  telefono: string;
  email: string;
  tipo: string;
  distrito: string;
  mensaje: string;
  status?: "nuevo" | "contactado" | "cerrado";
}

interface Appointment {
  date: string;
  time: string;
  name: string;
  phone: string;
  zone: string;
  projectType: string;
  notes: string;
  createdAt: string;
  status?: "pendiente" | "completada" | "cancelada";
}

type Tab = "dashboard" | "leads" | "citas" | "pedidos";

export function PanelAdmin() {
  const [authed, setAuthed] = useState(() => {
    if (typeof window === "undefined") return false;
    return sessionStorage.getItem(AUTH_KEY) === "true";
  });
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>("dashboard");
  const [search, setSearch] = useState("");

  // Datos - lazy init desde localStorage
  const [leads, setLeads] = useState<Lead[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      return JSON.parse(localStorage.getItem(LEADS_KEY) || "[]");
    } catch {
      return [];
    }
  });
  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      return JSON.parse(localStorage.getItem(APPOINTMENTS_KEY) || "[]");
    } catch {
      return [];
    }
  });

  const refreshData = () => {
    try {
      setLeads(JSON.parse(localStorage.getItem(LEADS_KEY) || "[]"));
      setAppointments(JSON.parse(localStorage.getItem(APPOINTMENTS_KEY) || "[]"));
    } catch {}
  };

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setAuthed(true);
      sessionStorage.setItem(AUTH_KEY, "true");
      setError("");
    } else {
      setError("Contraseña incorrecta");
    }
  };

  const logout = () => {
    setAuthed(false);
    sessionStorage.removeItem(AUTH_KEY);
    setOpen(false);
  };

  // Stats
  const newLeads = leads.filter((l) => !l.status || l.status === "nuevo").length;
  const pendingAppointments = appointments.filter((a) => !a.status || a.status === "pendiente").length;

  const updateLeadStatus = (timestamp: string, status: Lead["status"]) => {
    const updated = leads.map((l) =>
      l.timestamp === timestamp ? { ...l, status } : l
    );
    setLeads(updated);
    localStorage.setItem(LEADS_KEY, JSON.stringify(updated));
  };

  const updateAppointmentStatus = (createdAt: string, status: Appointment["status"]) => {
    const updated = appointments.map((a) =>
      a.createdAt === createdAt ? { ...a, status } : a
    );
    setAppointments(updated);
    localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(updated));
  };

  const exportToCSV = () => {
    const headers = ["Fecha", "Nombre", "Teléfono", "Email", "Tipo", "Distrito", "Mensaje", "Estado"];
    const rows = leads.map((l) => [
      l.timestamp,
      l.nombre,
      l.telefono,
      l.email,
      l.tipo,
      l.distrito,
      l.mensaje,
      l.status || "nuevo",
    ]);
    const csv = "\uFEFF" + [headers, ...rows]
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `crm_el_proletario_${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredLeads = leads.filter((l) => {
    if (!search) return true;
    return (
      l.nombre?.toLowerCase().includes(search.toLowerCase()) ||
      l.telefono?.includes(search) ||
      l.tipo?.toLowerCase().includes(search.toLowerCase())
    );
  });

  const filteredAppointments = appointments.filter((a) => {
    if (!search) return true;
    return (
      a.name?.toLowerCase().includes(search.toLowerCase()) ||
      a.phone?.includes(search) ||
      a.zone?.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <>
      {/* Botón para abrir panel */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 px-4 py-2 rounded-full bg-foreground text-background text-xs font-medium shadow-lg hover:opacity-90 transition-opacity"
        aria-label="Panel admin"
      >
        <LayoutDashboard className="w-3.5 h-3.5 inline mr-1.5" />
        Panel Admin
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-0 sm:p-4"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-card w-full max-w-5xl h-full sm:h-[90vh] sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {!authed ? (
                // Login
                <div className="flex-1 flex items-center justify-center p-8">
                  <div className="w-full max-w-sm">
                    <div className="text-center mb-6">
                      <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
                        <Lock className="w-8 h-8" />
                      </div>
                      <h2 className="text-2xl font-bold">Panel Admin</h2>
                      <p className="text-sm text-muted-foreground mt-1">
                        Ingresa tu contraseña para gestionar cotizaciones y citas
                      </p>
                    </div>
                    <div className="space-y-3">
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                          placeholder="Contraseña"
                          className="pr-10 rounded-xl h-12"
                        />
                        <button
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                          aria-label="Mostrar/ocultar contraseña"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {error && <p className="text-sm text-destructive">{error}</p>}
                      <Button onClick={handleLogin} className="w-full rounded-xl h-12">
                        Ingresar
                      </Button>
                      <p className="text-xs text-center text-muted-foreground">
                        Contraseña por defecto: <code className="bg-muted px-1.5 py-0.5 rounded">elproletario2026</code>
                        <br />
                        <span className="text-[10px]">Cámbiala en <code>PanelAdmin.tsx</code></span>
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {/* Header */}
                  <div className="flex items-center justify-between p-4 border-b border-border">
                    <div className="flex items-center gap-2">
                      <LayoutDashboard className="w-5 h-5 text-primary" />
                      <h2 className="font-bold">Panel Admin - El Proletario</h2>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button onClick={refreshData} variant="ghost" size="sm" className="rounded-full text-xs">
                        Actualizar
                      </Button>
                      <Button onClick={logout} variant="ghost" size="sm" className="rounded-full text-xs">
                        Salir
                      </Button>
                      <button
                        onClick={() => setOpen(false)}
                        className="p-2 rounded-lg hover:bg-muted"
                        aria-label="Cerrar"
                      >
                        ✕
                      </button>
                    </div>
                  </div>

                  {/* Tabs */}
                  <div className="flex gap-1 p-3 border-b border-border overflow-x-auto">
                    {([
                      { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
                      { id: "leads", label: `Cotizaciones (${leads.length})`, icon: FileText },
                      { id: "citas", label: `Citas (${appointments.length})`, icon: Calendar },
                    ] as { id: Tab; label: string; icon: React.ElementType }[]).map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setTab(t.id)}
                        className={cn(
                          "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap",
                          tab === t.id
                            ? "bg-primary text-primary-foreground"
                            : "hover:bg-muted"
                        )}
                      >
                        <t.icon className="w-4 h-4" />
                        {t.label}
                      </button>
                    ))}
                  </div>

                  {/* Content */}
                  <div className="flex-1 overflow-y-auto p-4">
                    {tab === "dashboard" && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                          <StatCard label="Cotizaciones totales" value={leads.length} icon={FileText} color="text-primary" />
                          <StatCard label="Cotizaciones nuevas" value={newLeads} icon={FileText} color="text-amber-500" />
                          <StatCard label="Citas agendadas" value={appointments.length} icon={Calendar} color="text-primary" />
                          <StatCard label="Citas pendientes" value={pendingAppointments} icon={Clock} color="text-amber-500" />
                        </div>

                        <div className="rounded-2xl border border-border bg-muted/30 p-5">
                          <h3 className="font-bold mb-2">📋 Cómo usar este panel</h3>
                          <ul className="text-sm text-muted-foreground space-y-1.5">
                            <li>• Las cotizaciones se guardan automáticamente cuando alguien envía el formulario de contacto</li>
                            <li>• Las citas se guardan cuando alguien agenda una medición técnica</li>
                            <li>• Cambia el estado de cada lead (nuevo → contactado → cerrado)</li>
                            <li>• Exporta tus leads a Excel/CSV para llevar un control externo</li>
                            <li>• <strong>Importante:</strong> Los datos se guardan en este navegador. Para sincronizar entre dispositivos, conecta Supabase (ver README).</li>
                          </ul>
                        </div>

                        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5">
                          <h3 className="font-bold mb-2 text-primary">🔐 Cambiar contraseña</h3>
                          <p className="text-sm text-muted-foreground">
                            Edita el archivo <code className="bg-muted px-1.5 py-0.5 rounded">src/components/site/PanelAdmin.tsx</code> y
                            cambia la constante <code className="bg-muted px-1.5 py-0.5 rounded">ADMIN_PASSWORD</code>.
                          </p>
                        </div>
                      </div>
                    )}

                    {tab === "leads" && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 flex-wrap">
                          <div className="relative flex-1 min-w-[200px]">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                              type="text"
                              placeholder="Buscar por nombre, teléfono o tipo..."
                              value={search}
                              onChange={(e) => setSearch(e.target.value)}
                              className="pl-10 rounded-xl h-10"
                            />
                          </div>
                          <Button onClick={exportToCSV} variant="outline" size="sm" className="rounded-full">
                            <Download className="w-4 h-4 mr-1.5" />
                            Exportar CSV
                          </Button>
                        </div>

                        {filteredLeads.length === 0 ? (
                          <div className="text-center py-12">
                            <FileText className="w-12 h-12 mx-auto text-muted-foreground/40 mb-3" />
                            <p className="text-muted-foreground">No hay cotizaciones todavía</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              Cuando alguien envíe el formulario de contacto, aparecerá aquí
                            </p>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            {filteredLeads.slice().reverse().map((lead) => (
                              <div key={lead.timestamp} className="rounded-xl border border-border bg-card p-4">
                                <div className="flex items-start justify-between gap-3 flex-wrap">
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                      <p className="font-bold">{lead.nombre || "Sin nombre"}</p>
                                      <span className={cn(
                                        "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase",
                                        lead.status === "cerrado" ? "bg-green-100 text-green-700" :
                                        lead.status === "contactado" ? "bg-blue-100 text-blue-700" :
                                        "bg-amber-100 text-amber-700"
                                      )}>
                                        {lead.status || "nuevo"}
                                      </span>
                                    </div>
                                    <div className="grid sm:grid-cols-2 gap-1 text-sm text-muted-foreground">
                                      <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {lead.telefono || "—"}</span>
                                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {lead.distrito || "—"}</span>
                                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {lead.timestamp}</span>
                                      <span>{lead.tipo || "—"}</span>
                                    </div>
                                    {lead.mensaje && (
                                      <p className="text-sm mt-2 text-foreground/80 line-clamp-2">{lead.mensaje}</p>
                                    )}
                                  </div>
                                  <div className="flex gap-1">
                                    <button
                                      onClick={() => updateLeadStatus(lead.timestamp, "contactado")}
                                      className="px-2 py-1 text-[10px] rounded-md bg-blue-100 text-blue-700 hover:bg-blue-200"
                                    >
                                      Contactado
                                    </button>
                                    <button
                                      onClick={() => updateLeadStatus(lead.timestamp, "cerrado")}
                                      className="px-2 py-1 text-[10px] rounded-md bg-green-100 text-green-700 hover:bg-green-200"
                                    >
                                      Cerrado
                                    </button>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {tab === "citas" && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 flex-wrap">
                          <div className="relative flex-1 min-w-[200px]">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                              type="text"
                              placeholder="Buscar por nombre, teléfono o zona..."
                              value={search}
                              onChange={(e) => setSearch(e.target.value)}
                              className="pl-10 rounded-xl h-10"
                            />
                          </div>
                        </div>

                        {filteredAppointments.length === 0 ? (
                          <div className="text-center py-12">
                            <Calendar className="w-12 h-12 mx-auto text-muted-foreground/40 mb-3" />
                            <p className="text-muted-foreground">No hay citas agendadas</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              Cuando alguien agende una medición técnica, aparecerá aquí
                            </p>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            {filteredAppointments.slice().reverse().map((apt) => (
                              <div key={apt.createdAt} className="rounded-xl border border-border bg-card p-4">
                                <div className="flex items-start justify-between gap-3 flex-wrap">
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                      <p className="font-bold">{apt.name}</p>
                                      <span className={cn(
                                        "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase",
                                        apt.status === "completada" ? "bg-green-100 text-green-700" :
                                        apt.status === "cancelada" ? "bg-red-100 text-red-700" :
                                        "bg-amber-100 text-amber-700"
                                      )}>
                                        {apt.status || "pendiente"}
                                      </span>
                                    </div>
                                    <div className="grid sm:grid-cols-2 gap-1 text-sm text-muted-foreground">
                                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(apt.date).toLocaleDateString("es-PE", { weekday: "long", day: "numeric", month: "long" })}</span>
                                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {apt.time}</span>
                                      <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {apt.phone}</span>
                                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {apt.zone}</span>
                                    </div>
                                    <p className="text-sm mt-1">📋 {apt.projectType}</p>
                                    {apt.notes && <p className="text-xs mt-1 text-muted-foreground">{apt.notes}</p>}
                                  </div>
                                  <div className="flex gap-1">
                                    <button
                                      onClick={() => updateAppointmentStatus(apt.createdAt, "completada")}
                                      className="px-2 py-1 text-[10px] rounded-md bg-green-100 text-green-700 hover:bg-green-200"
                                    >
                                      Completada
                                    </button>
                                    <button
                                      onClick={() => updateAppointmentStatus(apt.createdAt, "cancelada")}
                                      className="px-2 py-1 text-[10px] rounded-md bg-red-100 text-red-700 hover:bg-red-200"
                                    >
                                      Cancelada
                                    </button>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function StatCard({ label, value, icon: Icon, color }: { label: string; value: number; icon: React.ElementType; color: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <Icon className={cn("w-5 h-5 mb-2", color)} />
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
