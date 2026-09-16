import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Vidrios y Aluminios "El Proletario"',
    shortName: "El Proletario",
    description: 'Vidriería en Huaraz - Venta de aluminios, mamparas, ventanas, vidrios y accesorios',
    startUrl: "/",
    display: "standalone",
    backgroundColor: "#064e3b",
    themeColor: "#064e3b",
    orientation: "portrait-primary",
    scope: "/",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
    shortcuts: [
      {
        name: "Cotizar",
        shortName: "Cotizar",
        description: "Solicita tu cotización gratis",
        url: "/#contacto",
        icons: [{ src: "/icon-192.png", sizes: "192x192" }],
      },
      {
        name: "Llamar",
        shortName: "Llamar",
        description: "Llámanos directamente",
        url: "tel:+51937339125",
      },
    ],
  };
}
