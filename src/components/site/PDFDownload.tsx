"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { Button } from "@/components/ui/button";
import { FileText, Download, FileDown, MessageCircle, Send, Clock, MapPin } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export function PDFDownload() {
  const [downloading, setDownloading] = useState(false);

  const downloadGuide = () => {
    setDownloading(true);

    // Generate PDF-like content as HTML (opens print dialog → save as PDF)
    const html = `
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Guía de Vidriería - El Proletario</title>
<style>
  body { font-family: 'Georgia', serif; max-width: 800px; margin: 40px auto; padding: 20px; color: #1a1a1a; line-height: 1.6; }
  h1 { color: #064e3b; text-align: center; border-bottom: 3px solid #064e3b; padding-bottom: 15px; }
  h2 { color: #064e3b; margin-top: 30px; border-left: 5px solid #d4a017; padding-left: 15px; }
  h3 { color: #064e3b; }
  .cover { text-align: center; padding: 60px 20px; background: linear-gradient(135deg, #064e3b, #047857); color: white; border-radius: 12px; margin-bottom: 40px; }
  .cover h1 { color: white; border: none; font-size: 36px; }
  .cover p { font-size: 18px; opacity: 0.9; }
  .tip { background: #ecfdf5; border-left: 4px solid #064e3b; padding: 15px; margin: 15px 0; border-radius: 4px; }
  .warn { background: #fef3c7; border-left: 4px solid #d4a017; padding: 15px; margin: 15px 0; border-radius: 4px; }
  table { width: 100%; border-collapse: collapse; margin: 15px 0; }
  th, td { border: 1px solid #d1d5db; padding: 10px; text-align: left; }
  th { background: #064e3b; color: white; }
  .footer { text-align: center; padding: 30px 0; margin-top: 40px; border-top: 2px solid #064e3b; color: #6b7280; font-size: 14px; }
  @media print { body { margin: 0; } }
</style>
</head>
<body>

<div class="cover">
  <h1>Guía Completa de Vidriería para tu Hogar</h1>
  <p>Todo lo que necesitas saber antes de comprar vidrio y aluminio en Huaraz</p>
  <p style="margin-top: 20px;">Vidrios y Aluminios "El Proletario" · Huaraz - Áncash</p>
</div>

<h2>1. Tipos de vidrio: ¿cuál elegir?</h2>
<table>
<tr><th>Tipo</th><th>Usos</th><th>Ventajas</th></tr>
<tr><td>Templado</td><td>Baños, puertas, barandas</td><td>4-5x más resistente, seguro al romperse</td></tr>
<tr><td>Catedral</td><td>Baños, divisiones</td><td>Privacidad con luz natural</td></tr>
<tr><td>Reflejante</td><td>Ventanas exteriores, fachadas</td><td>Control solar, reduce calor</td></tr>
<tr><td>Incoloro</td><td>Vitrinas, ventanas</td><td>Máxima transparencia, económico</td></tr>
<tr><td>De color</td><td>Puertas, fachadas</td><td>Estético, control solar medio</td></tr>
</table>

<h2>2. Series de aluminio: ¿cuál te conviene?</h2>
<p><strong>Serie 20:</strong> Ventanas pequeñas y económicas. Ideal para baños y habitaciones.</p>
<p><strong>Serie 25:</strong> Ventanas medianas y puertas. Excelente relación calidad-precio.</p>
<p><strong>Serie 80:</strong> Ventanales grandes y cerramientos. Máxima resistencia.</p>
<p><strong>Sistema Directo:</strong> Sin marco visible. Estética minimalista para mamparas y divisiones.</p>

<h2>3. Cómo medir correctamente</h2>
<div class="tip">
<strong>Tip importante:</strong> Las medidas se redondean al múltiplo de 5 cm superior. Si tu espacio mide 102 cm, se factura a 105 cm. Si mide 107 cm, se factura a 110 cm.
</div>
<p>Para medir ventanas: mide el ancho de lado a lado (incluyendo marco) y el alto del alféizar al techo.</p>
<p>Para mamparas de baño: mide el ancho del vano y la altura del piso al techo.</p>

<h2>4. Vidrio para baño: recomendaciones</h2>
<p>En Huaraz, los baños suelen ser fríos. Recomendamos:</p>
<ul>
<li><strong>Vidrio templado 10mm</strong> para mamparas (balance perfecto de precio y resistencia)</li>
<li><strong>Tratamiento hidrofóbico</strong> opcional para evitar manchas de cal</li>
<li><strong>Vidrio catedral</strong> si necesitas privacidad</li>
<li><strong>Perfil roto</strong> para reducir sensación de frío</li>
</ul>

<h2>5. Vidrio para ventanas exteriores</h2>
<div class="warn">
<strong>Clima de Huaraz:</strong> Sol intenso de altura + frío en noche. Considera vidrio reflejante o doble cámara.
</div>
<p><strong>Vidrio reflejante:</strong> Reduce calor del sol durante el día.</p>
<p><strong>Doble cámara:</strong> Aísla térmicamente (frío de noche + calor de día).</p>
<p><strong>Serie recomendada:</strong> Serie 25 para ventanas medianas, Serie 80 para ventanales grandes.</p>

<h2>6. Mantenimiento</h2>
<p><strong>Mamparas:</strong> Limpiar con paño suave y agua. Evitar productos abrasivos. Secar con limpiavidrios.</p>
<p><strong>Ventanas de aluminio:</strong> Lubricar rieles cada 6 meses. Limpiar canaletas para evitar acumulación de polvo.</p>
<p><strong>Espejos:</strong> Limpiar con paño suave. No usar productos con amoníaco en los bordes.</p>

<h2>7. Antes de comprar</h2>
<ol>
<li>Solicita medición técnica gratuita (no improvises con cinta métrica)</li>
<li>Verifica que el vidrio sea de primera calidad (importado, no reciclado)</li>
<li>Confirma que la instalación la hagan profesionales</li>
<li>Pide factura o boleta con RUC</li>
<li>Confirma si la instalación está incluida en el precio</li>
</ol>

<div class="footer">
<p><strong>Vidrios y Aluminios "El Proletario"</strong></p>
<p>${BUSINESS.address} · ${BUSINESS.hours}</p>
<p>WhatsApp: ${BUSINESS.phoneDisplay} · ${BUSINESS.email}</p>
<p>Guía descargada desde ${typeof window !== "undefined" ? window.location.origin : "nuestra web"}</p>
</div>

</body>
</html>`;

    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const newWindow = window.open(url, "_blank");

    setTimeout(() => {
      setDownloading(false);
      if (newWindow) {
        alert("La guía se abrió en una nueva ventana. Usa Ctrl+P (o Cmd+P en Mac) y selecciona 'Guardar como PDF' para descargarla.");
      }
    }, 1000);
  };

  return (
    <section className="py-16 lg:py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-primary to-primary/85 text-primary-foreground p-8 lg:p-12 shadow-xl">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 text-white text-xs font-semibold mb-4">
                  <FileText className="w-3.5 h-3.5" />
                  Recurso gratuito
                </span>
                <h2 className="text-2xl lg:text-3xl font-bold mb-3">
                  Guía completa de vidriería para tu hogar
                </h2>
                <p className="opacity-90 mb-6 leading-relaxed">
                  PDF con todo lo que necesitas saber antes de comprar vidrio y
                  aluminio en Huaraz. Tipos de vidrio, series de aluminio, cómo
                  medir, mantenimiento y consejos para el clima de la sierra.
                </p>
                <Button
                  onClick={downloadGuide}
                  disabled={downloading}
                  size="lg"
                  className="rounded-full bg-white text-primary hover:bg-white/90 font-semibold"
                >
                  {downloading ? (
                    <>
                      <FileDown className="w-4 h-4 mr-2" />
                      Preparando guía...
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4 mr-2" />
                      Descargar guía gratis
                    </>
                  )}
                </Button>
                <p className="text-xs opacity-75 mt-3">
                  Sin costo · 7 capítulos · Formato PDF imprimible
                </p>
              </div>

              {/* Visual PDF mockup */}
              <div className="relative">
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="bg-white rounded-2xl shadow-2xl p-6 text-gray-900 max-w-xs mx-auto"
                >
                  <div className="text-center pb-4 mb-4 border-b-2 border-primary">
                    <div className="w-12 h-12 rounded-xl bg-primary mx-auto mb-2 flex items-center justify-center">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <p className="font-bold text-sm">Guía de Vidriería</p>
                    <p className="text-xs text-gray-500">El Proletario · Huaraz</p>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 bg-gray-200 rounded w-3/4" />
                    <div className="h-2 bg-gray-200 rounded w-full" />
                    <div className="h-2 bg-gray-200 rounded w-5/6" />
                    <div className="h-2 bg-primary/30 rounded w-1/2 mt-3" />
                    <div className="h-2 bg-gray-200 rounded w-full" />
                    <div className="h-2 bg-gray-200 rounded w-2/3" />
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// WhatsApp templates component
export function WhatsAppTemplates() {
  const templates = [
    {
      icon: "🚿",
      title: "Cotizar mampara",
      desc: "Para mamparas de baño o ducha",
      message: "Hola El Proletario, quiero cotizar una mampara para mi baño. Tengo las medidas aproximadas y me gustaría que me asesoren.",
    },
    {
      icon: "🪟",
      title: "Cotizar ventana",
      desc: "Para ventanas de aluminio",
      message: "Hola, necesito cotizar ventanas de aluminio para mi casa. ¿Qué series tienen disponibles y precios?",
    },
    {
      icon: "🛡️",
      title: "Cotizar baranda",
      desc: "Para barandas de cristal",
      message: "Hola, quiero cotizar una baranda de cristal para escalera/balcón. ¿Qué opciones tienen?",
    },
    {
      icon: "🪞",
      title: "Cotizar espejo",
      desc: "Para espejos decorativos",
      message: "Hola, necesito un espejo a medida con bisel. ¿Me pasan opciones y precios?",
    },
    {
      icon: "📦",
      title: "Comprar aluminios",
      desc: "Venta al por mayor y menor",
      message: "Hola, soy constructor/contratista y necesito aluminios al por mayor. ¿Tienen catálogo y precios mayoristas?",
    },
    {
      icon: "🔧",
      title: "Servicio técnico",
      desc: "Mantenimiento y reparación",
      message: "Hola, necesito servicio técnico para una mampara/ventana que instalaron. ¿Dan mantenimiento post-venta?",
    },
    {
      icon: "🕐",
      title: "Pedir horario",
      desc: "Consultar disponibilidad",
      message: "Hola, ¿cuál es su horario de atención y dirección exacta en Huaraz?",
    },
    {
      icon: "📍",
      title: "Cómo llegar",
      desc: "Ubicación del local",
      message: "Hola, ¿cómo llego a su local desde la Plaza de Armas de Huaraz? ¿Tienen estacionamiento?",
    },
  ];

  const openWhatsApp = (msg: string) => {
    window.open(
      `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  };

  return (
    <section className="py-16 lg:py-20 relative">
      <div className="container mx-auto px-4">
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-100 text-green-700 text-sm font-semibold mb-4">
            <MessageCircle className="w-4 h-4" />
            Mensajes rápidos
          </span>
          <h2 className="text-2xl lg:text-4xl font-bold tracking-tight mb-3">
            Escríbenos con <span className="text-gradient-teal">un solo toque</span>
          </h2>
          <p className="text-muted-foreground">
            Selecciona lo que necesitas y te conectamos directo a nuestro WhatsApp
            con un mensaje ya armado.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 max-w-5xl mx-auto">
            {templates.map((tpl) => (
              <motion.button
                key={tpl.title}
                onClick={() => openWhatsApp(tpl.message)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="group rounded-2xl border border-border bg-card p-4 text-left hover:border-green-500/40 hover:shadow-md transition-all"
              >
                <div className="text-3xl mb-2">{tpl.icon}</div>
                <p className="font-bold text-sm mb-1">{tpl.title}</p>
                <p className="text-xs text-muted-foreground mb-3">{tpl.desc}</p>
                <div className="flex items-center gap-1 text-xs font-medium text-green-600 group-hover:gap-2 transition-all">
                  <Send className="w-3 h-3" />
                  Enviar
                </div>
              </motion.button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="text-center mt-8 flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-primary" />
              {BUSINESS.hours}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-primary" />
              {BUSINESS.address}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
