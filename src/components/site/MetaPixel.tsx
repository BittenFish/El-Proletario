"use client";

import Script from "next/script";

/**
 * Meta Pixel para Facebook/Instagram Ads
 *
 * PARA ACTIVAR:
 * 1. Ve a https://business.facebook.com
 * 2. Crea un Business Manager (gratis)
 * 3. Ve a "Events Manager" → "Data Sources" → "Web" → "Connect"
 * 4. Crea un Pixel nuevo (nombre: "El Proletario")
 * 5. Copia tu Pixel ID (formato: 123456789012345)
 * 6. Reemplaza TU_PIXEL_ID abajo
 * 7. git push
 *
 * Después podrás crear campañas de Facebook/Instagram Ads y
 * trackear conversiones (cuándo alguien cotiza).
 */

const META_PIXEL_ID = "TU_PIXEL_ID";

export function MetaPixel() {
  if (META_PIXEL_ID === "TU_PIXEL_ID") return null;

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${META_PIXEL_ID}');
          fbq('track', 'PageView');
        `}
      </Script>
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  );
}

/**
 * Evento para trackear cuando alguien envía una cotización
 */
export function trackLead() {
  if (typeof window === "undefined") return;
  if (META_PIXEL_ID === "TU_PIXEL_ID") return;
  if ((window as any).fbq) {
    (window as any).fbq("track", "Lead", {
      content_name: "Cotización El Proletario",
      content_category: "Vidriería",
    });
  }
}

/**
 * Evento para trackear cuando alguien agenda una cita
 */
export function trackSchedule() {
  if (typeof window === "undefined") return;
  if (META_PIXEL_ID === "TU_PIXEL_ID") return;
  if ((window as any).fbq) {
    (window as any).fbq("track", "Schedule", {
      content_name: "Medición Técnica El Proletario",
    });
  }
}
