import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://el-proletario.vercel.app";

  // Páginas por zona (SEO local)
  const zones = ["huaraz", "carhuaz", "yungay", "caraz", "recuay", "chimbote", "casma"];
  const services = ["mamparas", "ventanas", "puertas", "barandas", "espejos", "vidrios", "aluminios"];

  const zoneUrls = zones.map((zone) => ({
    url: `${baseUrl}/zona/${zone}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const serviceUrls = services.map((service) => ({
    url: `${baseUrl}/servicio/${service}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...zoneUrls,
    ...serviceUrls,
  ];
}
