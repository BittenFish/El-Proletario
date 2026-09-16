"use client";

import { Reveal } from "./Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    q: "¿Cuánto demora la instalación de una mampara de vidrio?",
    a: "Una mampara estándar de baño se instala en 3-4 horas. Sin embargo, el proceso completo (desde la medición hasta la entrega) toma entre 7 a 12 días hábiles, ya que el vidrio templado debe fabricarse a medida en nuestro taller de Huaraz.",
  },
  {
    q: "¿La medición y cotización tienen costo?",
    a: "No. La visita técnica de medición y la cotización detallada son 100% gratuitas en Huaraz y alrededores (Carhuaz, Yungay, Caraz, Recuay). Solo te pedimos confirmar la cita con 24h de anticipación. Recibirás la propuesta detallada en un máximo de 48 horas.",
  },
  {
    q: "¿El vidrio es resistente? ¿Qué cuidados debe tener?",
    a: "Usamos vidrio de primera calidad importado. El vidrio templado es 4-5 veces más resistente que el vidrio común y, en caso de rotura por impacto extremo, se desintegra en pequeños fragmentos redondeados seguros. Como todo vidrio, requiere cuidados básicos: evitar golpes con objetos duros, no apoyar herramientas sobre las mamparas, y limpiar con paños suaves. Con buen uso, la vida útil es de muchos años.",
  },
  {
    q: "¿Qué pasa si el vidrio se rompe después de la instalación?",
    a: "El vidrio es un material frágil por naturaleza y no se fabrica en Perú, por lo que no ofrecemos garantía sobre roturas posteriores a la instalación. Sin embargo, el vidrio templado es muy resistente a uso normal. Si se rompe por impacto, ofrecemos servicio de reemplazo con descuento especial para clientes existentes. Recomendamos contratar un seguro hogar que cubra este tipo de eventos.",
  },
  {
    q: "¿Qué zonas de Huaraz y Áncash cubren?",
    a: "Cubrimos Huaraz ciudad, el Callejón de Huaylas (Carhuaz, Yungay, Caraz, Mancos, Mato), Recuay, y zonas aledañas. Para proyectos fuera de Huaraz ciudad, la visita técnica puede tener un costo de movilidad que se descuenta del total al confirmar el proyecto.",
  },
  {
    q: "¿Ofrecen financiamiento o pago en cuotas?",
    a: "Sí. Aceptamos efectivo, transferencias, Yape, Plin y tarjetas de crédito/débito. Para proyectos desde S/ 1,500 ofrecemos pago diferido 50/50 (50% al confirmar el pedido, 50% al instalar). También coordinamos con tarjetas de crédito en cuotas.",
  },
  {
    q: "¿Cómo se calcula el precio del vidrio por medidas?",
    a: "Trabajamos por medidas exactas redondeadas al múltiplo de 5 cm superior. Por ejemplo: si tu mampara mide 102 cm se factura a 105 cm, si mide 107 cm se factura a 110 cm. Esto se debe a que el vidrio templado se corta antes del temple y el redondeo asegura precisión en fabricación. El precio final se calcula multiplicando el área (m²) por el precio del tipo de vidrio.",
  },
  {
    q: "¿El vidrio templado es seguro para niños y mascotas?",
    a: "Absolutamente. El vidrio templado es 4-5 veces más resistente que el vidrio común y, en caso de rotura, se desintegra en pequeños fragmentos redondeados que no causan cortes graves. Cumple con la norma internacional ANSI Z97.1 y la peruana NTP 399.050.",
  },
  {
    q: "¿Hacen mantenimiento posterior a la instalación?",
    a: "Sí, contamos con servicio técnico post-venta para ajustes, sellado, cambio de herrajes y mantenimiento preventivo. Cobramos tarifas preferenciales para clientes existentes. Contáctanos por WhatsApp para coordinar una visita técnica.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-20 lg:py-28 bg-muted/30">
      <div className="container mx-auto px-4 max-w-3xl">
        <Reveal className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Preguntas frecuentes
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Resolvemos tus <span className="text-gradient-teal">dudas</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Lo que más nos preguntan antes de contratar.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border border-border rounded-2xl px-5 bg-card data-[state=open]:shadow-md transition-shadow"
              >
                <AccordionTrigger className="text-left text-base font-semibold hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
