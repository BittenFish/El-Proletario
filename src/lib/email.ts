"use client";

/**
 * Notificaciones por Email con EmailJS
 *
 * PARA ACTIVAR:
 * 1. Ve a https://www.emailjs.com y crea cuenta gratis (200 emails/mes gratis)
 * 2. Conecta tu servicio de email (Gmail, Outlook, etc.)
 *    - Service ID: copia el ID que aparece (ej: service_xxxxx)
 * 3. Crea un template de email:
 *    - Asunto: "Nueva cotización - El Proletario"
 *    - Contenido: nombre, telefono, email, tipo, distrito, mensaje
 *    - Template ID: copia el ID (ej: template_xxxxx)
 * 4. En Account > General, copia tu Public Key
 * 5. Reemplaza los 3 valores abajo
 * 6. Instala: npm install @emailjs/browser
 * 7. Haz git push
 *
 * Cuando alguien envíe el formulario, te llegará un email automáticamente.
 */

// === CONFIGURACIÓN (reemplaza estos valores) ===
export const EMAILJS_CONFIG = {
  serviceId: "service_xxxxx", // ← Tu Service ID
  templateId: "template_xxxxx", // ← Tu Template ID
  publicKey: "xxxxxxxxxxxxxxx", // ← Tu Public Key
  // Email donde quieres recibir las notificaciones
  toEmail: "ventas@elproletario.com.pe",
};

export const isEmailJSConfigured = () => {
  return (
    EMAILJS_CONFIG.serviceId !== "service_xxxxx" &&
    EMAILJS_CONFIG.templateId !== "template_xxxxx" &&
    EMAILJS_CONFIG.publicKey !== "xxxxxxxxxxxxxxx"
  );
};

/**
 * Envía una notificación por email cuando alguien cotiza
 *
 * @param data - Datos del lead
 * @returns Promise<boolean> - true si se envió, false si no
 */
export async function sendEmailNotification(data: {
  nombre: string;
  telefono: string;
  email: string;
  tipo: string;
  distrito: string;
  mensaje: string;
}): Promise<boolean> {
  if (!isEmailJSConfigured()) {
    // Si no está configurado, no fallar - solo retornar false
    console.log("EmailJS no configurado - omitiendo notificación por email");
    return false;
  }

  try {
    // Import dinámico para evitar error si no está instalado
    const emailjs = (await import("@emailjs/browser")).default;

    await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateId,
      {
        to_email: EMAILJS_CONFIG.toEmail,
        from_name: data.nombre,
        from_phone: data.telefono,
        from_email: data.email || "No especificado",
        project_type: data.tipo,
        district: data.distrito || "No especificado",
        message: data.mensaje || "Sin mensaje",
        reply_to: data.email || data.telefono,
      },
      EMAILJS_CONFIG.publicKey
    );

    return true;
  } catch (error) {
    console.error("Error enviando email:", error);
    return false;
  }
}
