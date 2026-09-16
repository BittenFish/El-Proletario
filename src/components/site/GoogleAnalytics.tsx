"use client";

import Script from "next/script";

/**
 * Google Analytics 4
 *
 * PARA ACTIVAR:
 * 1. Ve a https://analytics.google.com y crea una cuenta
 * 2. Crea una propiedad "El Proletario"
 * 3. Crea un flujo de datos Web con tu URL
 * 4. Copia tu "Measurement ID" (formato: G-XXXXXXXXXX)
 * 5. Reemplaza G-XXXXXXXXXX abajo por tu ID real
 * 6. Haz git push y Vercel publicará con Analytics activo
 */

const GA_MEASUREMENT_ID = "G-XXXXXXXXXX"; // ← REEMPLAZA por tu ID real

export function GoogleAnalytics() {
  // No renderizar si no hay ID configurado
  if (GA_MEASUREMENT_ID === "G-XXXXXXXXXX") {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
    </>
  );
}
