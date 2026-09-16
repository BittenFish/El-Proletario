"use client";

import { Reveal } from "./Reveal";
import { Building2, Hotel, Utensils, Store, Hospital, Briefcase } from "lucide-react";

const CLIENT_TYPES = [
  { icon: Hotel, label: "Hoteles", desc: "Hospedajes en Huaraz" },
  { icon: Utensils, label: "Restaurantes", desc: "Gastronomía local" },
  { icon: Store, label: "Locales comerciales", desc: "Tiendas y retail" },
  { icon: Hospital, label: "Clínicas", desc: "Centros de salud" },
  { icon: Building2, label: "Edificios", desc: "Multifamiliares" },
  { icon: Briefcase, label: "Oficinas", desc: "Espacios de trabajo" },
];

export function CorporateClients() {
  return (
    <section className="py-16 lg:py-20 relative">
      <div className="container mx-auto px-4">
        <Reveal className="text-center mb-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Clientes corporativos
          </span>
          <h2 className="text-2xl lg:text-4xl font-bold tracking-tight mb-3">
            Empresas que confían en <span className="text-gradient-teal">El Proletario</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Hemos trabajado con hoteles, restaurantes, clínicas y oficinas en
            Huaraz y Áncash. Tu empresa puede ser la siguiente.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 max-w-4xl mx-auto">
            {CLIENT_TYPES.map((client) => (
              <div
                key={client.label}
                className="group rounded-2xl border border-border bg-card p-4 text-center hover:border-primary/40 hover:shadow-md transition-all"
              >
                <div className="w-11 h-11 mx-auto rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <client.icon className="w-5 h-5" />
                </div>
                <p className="text-sm font-bold">{client.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{client.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 text-center">
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              ¿Quieres ver ejemplos de nuestros proyectos corporativos? Solicítalos
              en el formulario de contacto y te enviaremos un portafolio
              personalizado según tu rubro.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
