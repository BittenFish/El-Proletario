/**
 * Servicio de envío de notificaciones vía WhatsApp
 *
 * REALIDAD SOBRE WHATSAPP:
 * WhatsApp NO tiene API gratis para enviar mensajes "invisibles" al negocio.
 * Para eso necesitarías WhatsApp Business API oficial (de pago) o Twilio.
 *
 * SOLUCIÓN GRATIS (lo que usan todas las vidrierías en Perú):
 * Click-to-chat con wa.me links. El cliente toca "Enviar", se abre WhatsApp
 * con el mensaje pre-armado, y solo da "Send". 1 toque extra, 100% confiable.
 *
 * Esta función arma el mensaje y abre WhatsApp de la forma más fluida posible.
 * En móvil abre la app directa, en desktop abre WhatsApp Web.
 */

import { BUSINESS } from "./business";

/**
 * Abre WhatsApp con un mensaje pre-armado.
 * El cliente solo debe presionar "Send" en su WhatsApp.
 *
 * @param message - El mensaje a enviar
 * @param phoneNumber - Número en formato internacional sin + (default: el del negocio)
 */
export function sendWhatsAppMessage(message: string, phoneNumber: string = BUSINESS.whatsappNumber): void {
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  // En móvil, wa.me abre la app de WhatsApp directamente
  // En desktop, abre WhatsApp Web
  window.open(url, "_blank");
}

/**
 * Arma un mensaje formateado para WhatsApp y lo envía.
 * Usa el formato que WhatsApp entiende con *negritas* y saltos de línea.
 */
export function notifyBusiness(data: {
  type: "cotizacion" | "cita" | "pedido" | "configuracion" | "quiz" | "chat";
  title: string;
  fields: { label: string; value: string }[];
  customerName?: string;
  customerPhone?: string;
}): void {
  const emojis: Record<string, string> = {
    cotizacion: "🆕",
    cita: "📅",
    pedido: "🛒",
    configuracion: "🛁",
    quiz: "🎯",
    chat: "💬",
  };

  const emoji = emojis[data.type] || "📧";
  const fieldsText = data.fields
    .map((f) => `*${f.label}:* ${f.value}`)
    .join("\n");

  const message = `${emoji} *${data.title}*

${fieldsText}

---
Enviado desde: el-proletario.vercel.app`;

  sendWhatsAppMessage(message);
}

/**
 * Verifica si el dispositivo es móvil (para mostrar UX diferente)
 */
export function isMobile(): boolean {
  if (typeof window === "undefined") return false;
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
}
