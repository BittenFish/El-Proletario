/**
 * Schema.org LocalBusiness - JSON-LD structured data
 *
 * Esto hace que Google muestre tu negocio con estrellas, horario,
 * teléfono y dirección directamente en los resultados de búsqueda.
 *
 * Más info: https://schema.org/LocalBusiness
 */

export const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": "https://el-proletario.vercel.app",
  name: 'Vidrios y Aluminios "El Proletario"',
  image: "https://el-proletario.vercel.app/logo.png",
  description: 'Vidriería en Huaraz especializada en venta de aluminios, instalación de ventanas (Sistema Directo, Estructura, Serie 20, 25, 80), vidrios de todos los tipos (catedral, incoloro, reflejante, bronce, ácido), mamparas, puertas de cristal, barandas, espejos, acrílicos y accesorios.',
  url: "https://el-proletario.vercel.app",
  telephone: "+51937339125",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jr. José de la Mar 727",
    addressLocality: "Huaraz",
    addressRegion: "Áncash",
    postalCode: "02001",
    addressCountry: "PE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -9.5269,
    longitude: -77.5285,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "20:00",
    },
  ],
  areaServed: [
    { "@type": "City", name: "Huaraz" },
    { "@type": "City", name: "Carhuaz" },
    { "@type": "City", name: "Yungay" },
    { "@type": "City", name: "Caraz" },
    { "@type": "City", name: "Recuay" },
    { "@type": "State", name: "Áncash" },
  ],
  sameAs: [
    // Añade aquí tus redes sociales cuando las tengas
    // "https://www.facebook.com/elproletario",
    // "https://www.instagram.com/elproletario",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "0",
    // Actualiza estos valores cuando tengas reseñas reales
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios de Vidriería",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Venta de Aluminios",
          description: "Venta al por mayor y menor de perfiles de aluminio. Serie 20, 25, 80, Sistema Directo, Estructura.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Instalación de Ventanas y Puertas",
          description: "Instalación profesional con todas las series de aluminio.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Mamparas de Vidrio Templado",
          description: "Mamparas para baños y divisiones con vidrio templado 8mm.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Barandas de Cristal e Inox",
          description: "Barandas para escaleras, balcones y terrazas. Interior y exterior.",
        },
      },
    ],
  },
};
