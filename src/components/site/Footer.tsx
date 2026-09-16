"use client";

import { Sparkles, Phone, Mail, MapPin, Instagram, Facebook, Clock, MessageCircle, BadgeCheck, FileText, Building } from "lucide-react";
import { BUSINESS, MAPS_URL } from "@/lib/business";

const FOOTER_LINKS = {
  servicios: [
    "Mamparas de vidrio",
    "Ventanas de aluminio",
    "Puertas de cristal",
    "Barandas de cristal",
    "Espejos decorativos",
    "Divisiones de vidrio",
  ],
  empresa: [
    "Sobre nosotros",
    "Proyectos",
    "Soporte técnico",
    "Cobertura",
    "Trabaja con nosotros",
  ],
  zonas: [
    "Huaraz",
    "Callejón de Huaylas",
    "Carhuaz",
    "Yungay",
    "Caraz",
    "Recuay",
  ],
};

export function Footer() {
  return (
    <footer className="mt-auto bg-foreground text-background">
      <div className="container mx-auto px-4 py-14 lg:py-20">
        <div className="grid lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#inicio" className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-md">
                <Sparkles className="w-5 h-5 text-primary-foreground" strokeWidth={2.4} />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-sm font-bold tracking-tight">
                  Vidrios y Aluminios
                </span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-gradient-teal font-bold">
                  "El Proletario"
                </span>
              </div>
            </a>
            <p className="text-sm opacity-75 leading-relaxed max-w-sm mb-6">
              Vidriería en Huaraz con más de {BUSINESS.stats.yearsExperience} años
              de experiencia fabricando e instalando vidrio templado, mamparas,
              ventanas de aluminio, barandas y espejos a medida.
            </p>

            <div className="space-y-2 text-sm">
              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                className="flex items-center gap-3 opacity-80 hover:opacity-100 transition-opacity"
              >
                <Phone className="w-4 h-4 text-primary" />
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={BUSINESS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 opacity-80 hover:opacity-100 transition-opacity"
              >
                <MessageCircle className="w-4 h-4 text-primary" />
                WhatsApp directo
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-center gap-3 opacity-80 hover:opacity-100 transition-opacity"
              >
                <Mail className="w-4 h-4 text-primary" />
                {BUSINESS.email}
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 opacity-80 hover:opacity-100 transition-opacity"
              >
                <MapPin className="w-4 h-4 text-primary" />
                {BUSINESS.address}
              </a>
              <div className="flex items-center gap-3 opacity-80">
                <Clock className="w-4 h-4 text-primary" />
                {BUSINESS.hours}
              </div>
            </div>
          </div>

          {/* Links */}
          <FooterColumn title="Servicios" links={FOOTER_LINKS.servicios} />
          <FooterColumn title="Empresa" links={FOOTER_LINKS.empresa} />
          <FooterColumn title="Zonas de cobertura" links={FOOTER_LINKS.zonas} />
        </div>

        {/* SUNAT/Municipal seals */}
        <div className="mt-10 pt-8 border-t border-white/10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
                <BadgeCheck className="w-4 h-4 text-primary" />
                <div className="text-xs">
                  <p className="font-semibold">RUC: {BUSINESS.legal.ruc}</p>
                  <p className="opacity-70">SUNAT</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
                <FileText className="w-4 h-4 text-primary" />
                <div className="text-xs">
                  <p className="font-semibold">Facturación electrónica</p>
                  <p className="opacity-70">Boleta y factura</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
                <Building className="w-4 h-4 text-primary" />
                <div className="text-xs">
                  <p className="font-semibold">Registro municipal</p>
                  <p className="opacity-70">{BUSINESS.legal.registroMunicipal}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, label: "Instagram", href: BUSINESS.social.instagram },
                { icon: Facebook, label: "Facebook", href: BUSINESS.social.facebook },
                { icon: MessageCircle, label: "TikTok", href: BUSINESS.social.tiktok },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-colors"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <p className="text-xs opacity-60 text-center mt-6">
            © {new Date().getFullYear()} {BUSINESS.name}. Todos los derechos
            reservados. {BUSINESS.legal.razonSocial} · Huaraz - Áncash, Perú.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h4 className="text-sm font-semibold uppercase tracking-wider opacity-90 mb-4">
        {title}
      </h4>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-sm opacity-70 hover:opacity-100 hover:text-primary transition-colors"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
