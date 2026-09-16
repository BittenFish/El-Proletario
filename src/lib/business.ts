/**
 * Configuración central del negocio — Vidrios y Aluminios "El Proletario"
 * Edita estos valores para actualizar toda la web rápidamente.
 */
export const BUSINESS = {
  name: 'Vidrios y Aluminios "El Proletario"',
  shortName: "El Proletario",
  tagline: "Vidriería & Aluminios",
  city: "Huaraz",
  region: "Áncash",
  country: "Perú",
  address: "Jr. José de la Mar 727, Huaraz",
  phoneDisplay: "937 339 125",
  phoneRaw: "+51937339125",
  whatsappNumber: "51937339125",
  email: "ventas@elproletario.com.pe",
  hours: "Lun - Sáb: 8:00 am - 8:00 pm",
  hoursShort: "8am - 8pm",
  // WhatsApp deep link con mensaje precargado
  whatsappUrl: `https://wa.me/51937339125?text=${encodeURIComponent(
    'Hola Vidrios y Aluminios "El Proletario", vi su web y quiero cotizar un proyecto.'
  )}`,
  // Pagos móviles
  yape: {
    number: "937 339 125",
    name: "Vidrios y Aluminios El Proletario",
  },
  plin: {
    number: "937 339 125",
    name: "El Proletario",
  },
  // Redes sociales (placeholders)
  social: {
    facebook: "#",
    instagram: "#",
    tiktok: "#",
  },
  // SUNAT / registro municipal (placeholders para que el dueño actualice)
  legal: {
    ruc: "20XXXXXXXXX1",
    razonSocial: 'VIDRIOS Y ALUMINIOS "EL PROLETARIO" E.I.R.L.',
    registroMunicipal: "Municipalidad Provincial de Huaraz",
  },
  // Años de experiencia y stats para marketing
  stats: {
    yearsExperience: 15,
    projectsCompleted: 1200,
    happyClients: 600,
    satisfactionRate: 98, // % de satisfacción
  },
  // Referencias turísticas cerca del local
  location: {
    referencia: "A 2 cuadras de la Plaza de Armas de Huaraz",
    landmark: "Plaza de Armas de Huaraz",
    distanciaCentro: "200 metros del centro",
  },
} as const;

// Mapa de Google Maps para la dirección (embed + link)
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Jr. José de la Mar 727, Huaraz, Áncash, Perú"
)}`;
export const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(
  "Jr. José de la Mar 727, Huaraz, Áncash, Perú"
)}&output=embed`;

/**
 * Lógica de cotización basada en medidas reales.
 * Regla de negocio: Si la medida del cliente es 102 cm → se factura a 105 cm.
 * Si es 107 cm → se factura a 110 cm. Es decir, redondeo hacia arriba al múltiplo de 5.
 */
export function roundToFive(cm: number): number {
  return Math.ceil(cm / 5) * 5;
}

/**
 * Tipos de productos y sus precios por m² (en Soles).
 * Estos precios son referenciales y deben confirmarse con medición técnica.
 */
export const PRODUCT_PRICES: Record<string, { label: string; pricePerM2: number; icon: string }> = {
  mampara: { label: "Mampara de vidrio", pricePerM2: 480, icon: "🚿" },
  ventana: { label: "Ventana de aluminio", pricePerM2: 320, icon: "🪟" },
  puerta: { label: "Puerta de cristal", pricePerM2: 650, icon: "🚪" },
  baranda: { label: "Baranda de cristal", pricePerM2: 580, icon: "🛡️" },
  espejo: { label: "Espejo", pricePerM2: 220, icon: "🪞" },
  division: { label: "División de vidrio", pricePerM2: 420, icon: "🔲" },
  acrilico: { label: "Acrílico / Policarbonato", pricePerM2: 280, icon: "▹" },
  cuadro: { label: "Cuadro de aluminio", pricePerM2: 180, icon: "⬜" },
};

export type ProductType = "mampara" | "ventana" | "puerta" | "baranda" | "espejo" | "division" | "acrilico" | "cuadro";

/**
 * Tipos de vidrio con multiplicador de precio.
 */
export const GLASS_TYPES = {
  templado8: { label: "Templado 8mm", multiplier: 1.0 },
  templado10: { label: "Templado 10mm", multiplier: 1.25 },
  templado12: { label: "Templado 12mm", multiplier: 1.55 },
  laminado: { label: "Laminado 8+8mm", multiplier: 1.8 },
} as const;

export type GlassType = keyof typeof GLASS_TYPES;

/**
 * Tier de herrajes / acabados.
 */
export const HARDWARE_TIERS = {
  standard: { label: "Estándar", adder: 0 },
  premium: { label: "Premium", adder: 150 },
  luxury: { label: "Lujo (inox 316)", adder: 320 },
} as const;

export type HardwareTier = keyof typeof HARDWARE_TIERS;

/**
 * Series de aluminio disponibles para instalación.
 * Incluye Estructura como sistema intermedio entre Sistema Directo y Serie 25.
 */
export const ALUMINUM_SERIES = [
  {
    id: "directo",
    name: "Sistema Directo",
    description: "Sistema de instalación directa sin marco visible. El vidrio se fija con herrajes especiales al piso, pared o techo. Estética minimalista y moderna, ideal para mamparas walk-in y divisiones de cristal contemporáneas.",
    thickness: "1.0 - 1.4 mm",
    use: "Mamparas, divisiones, barandas",
    features: ["Sin marco visible", "Acabado flotante", "Herrajes ocultos", "Vidrio 8-12mm"],
    color: "from-emerald-500 to-teal-600",
  },
  {
    id: "estructura",
    name: "Estructura",
    description: "Sistema intermedio entre el Sistema Directo y la Serie 25. Combina la estética limpia del directo con la estructura del aluminio. Versátil para proyectos que requieren más soporte que el directo pero menor perfil que la serie 25.",
    thickness: "1.2 mm",
    use: "Mamparas, ventanas medianas, divisiones",
    features: ["Perfil discreto", "Soporte intermedio", "Versátil", "Acabado moderno"],
    color: "from-teal-500 to-emerald-600",
  },
  {
    id: "serie20",
    name: "Serie 20",
    description: "Perfil de aluminio de 20mm de ancho, básico y económico. Ideal para ventanas corredizas pequeñas y residenciales. Ligero y resistente a la humedad, perfecto para baños y habitaciones.",
    thickness: "1.0 mm",
    use: "Ventanas corredizas pequeñas, fijas",
    features: ["Perfil 20mm", "Para ventanas pequeñas", "Fácil instalación", "Acabado natural o pintado"],
    color: "from-emerald-600 to-green-700",
  },
  {
    id: "serie25",
    name: "Serie 25",
    description: "Perfil de 25mm más robusto y reforzado que la serie 20. Excelente relación calidad-precio para ventanas medianas a grandes y puertas corredizas. Cuenta con rodamientos de nylon para deslizamiento suave.",
    thickness: "1.2 mm",
    use: "Ventanas medianas/grandes, puertas",
    features: ["Perfil 25mm reforzado", "Rodamientos nylon", "Mayor resistencia", "Cierre hermético"],
    color: "from-amber-500 to-orange-600",
  },
  {
    id: "serie80",
    name: "Serie 80",
    description: "Sistema pesado de 80mm para ventanales grandes y cerramientos de terrazas. Máxima resistencia al viento y la intemperie. Uso intensivo en proyectos comerciales y residenciales de gran escala.",
    thickness: "1.6 - 2.0 mm",
    use: "Ventanales grandes, cerramientos",
    features: ["Perfil 80mm pesado", "Alta resistencia", "Para grandes luces", "Uso intensivo"],
    color: "from-slate-600 to-zinc-700",
  },
] as const;

/**
 * Colores de aluminio disponibles.
 */
export const ALUMINUM_COLORS = [
  { id: "negro", name: "Negro", hex: "#1a1a1a", desc: "Moderno y elegante, combina con todo" },
  { id: "gris", name: "Gris", hex: "#6b7280", desc: "Sobrio y contemporáneo" },
  { id: "natural", name: "Natural", hex: "#c8c8c8", desc: "Acabado aluminio pulido clásico" },
  { id: "maderado", name: "Maderado", hex: "#8b5a2b", desc: "Imitación madera, estilo rústico" },
  { id: "madera-tacto", name: "Madera Tacto", hex: "#6b3d18", desc: "Madera tacto real, premium" },
] as const;

/**
 * Tipos de vidrio disponibles - con espesores reales que manejamos.
 * Espesores: 3mm (semidoble), 4mm (doble), 5.5mm y 6mm (triple), 8mm.
 */
export const GLASS_GALLERY = [
  {
    id: "catedral",
    name: "Vidrio Catedral",
    description: "Vidrio translúcido con textura decorativa que permite el paso de luz pero bloquea la visibilidad directa. Disponible en variedad de texturas (llovizna, martelé, delta, etc.) y colores. Ideal para baños, divisiones y puertas.",
    espesores: ["3mm"],
    variants: ["Catedral incoloro 3mm", "Catedral a color 3mm"],
    uses: ["Baños", "Divisiones", "Puertas interiores", "Ventanas decorativas", "Muebles"],
    privacy: 5,
    light: 4,
    color: "linear-gradient(135deg, rgba(255,255,255,0.6), rgba(200,230,220,0.5))",
    pattern: "cathedral",
  },
  {
    id: "incoloro",
    name: "Vidrio Incoloro",
    description: "Vidrio transparente clásico de máxima claridad y luminosidad. La opción más versátil, disponible en múltiples espesores según el uso requerido. Desde ventanas hasta mamparas.",
    espesores: ["3mm", "4mm", "5.5mm", "6mm", "8mm"],
    variants: ["Semidoble 3mm", "Doble 4mm", "Triple 5.5mm", "Triple 6mm", "Especial 8mm"],
    uses: ["Ventanas", "Mamparas", "Espejos", "Vitrinas", "Muebles", "Tragaluz"],
    privacy: 1,
    light: 5,
    color: "linear-gradient(135deg, rgba(255,255,255,0.9), rgba(220,240,250,0.7))",
    pattern: "clear",
  },
  {
    id: "bronce",
    name: "Vidrio Bronce",
    description: "Vidrio tintado en color bronce que combina estética con control solar. Reduce el paso de luz y brillo, da privacidad media y un toque elegante. Ideal para climas con sol intenso como Huaraz.",
    espesores: ["4mm", "5.5mm", "6mm"],
    variants: ["Doble 4mm", "Triple 5.5mm", "Triple 6mm"],
    uses: ["Puertas", "Ventanas exteriores", "Divisiones", "Fachadas", "Mamparas"],
    privacy: 3,
    light: 3,
    color: "linear-gradient(135deg, rgba(150,100,50,0.6), rgba(80,50,30,0.7))",
    pattern: "color",
  },
  {
    id: "reflejante",
    name: "Vidrio Reflejante",
    description: "Vidrio con capa reflectiva que reduce el ingreso de calor y brillo solar. Excelente para el clima de altura de Huaraz. Ofrece privacidad diurna (se ve desde el lado oscuro).",
    espesores: ["4mm", "5.5mm", "6mm"],
    variants: ["Doble 4mm", "Triple 5.5mm", "Triple 6mm"],
    uses: ["Ventanas exteriores", "Fachadas", "Oficinas", "Cerramientos"],
    privacy: 4,
    light: 3,
    color: "linear-gradient(135deg, rgba(80,130,180,0.6), rgba(40,80,120,0.7))",
    pattern: "reflective",
  },
  {
    id: "acido",
    name: "Vidrio Ácido / Arenado",
    description: "Vidrio con tratamiento químico (ácido) o mecánico (arenado) que crea una superficie mate translúcida. Elegante y moderno, ofrece privacidad con máxima difusión de luz. Superior al catedral en acabado.",
    espesores: ["4mm", "6mm"],
    variants: ["Doble 4mm", "Triple 6mm"],
    uses: ["Puertas", "Divisiones de oficina", "Baños modernos", "Barandas", "Letreros"],
    privacy: 5,
    light: 4,
    color: "linear-gradient(135deg, rgba(220,220,220,0.85), rgba(200,200,200,0.7))",
    pattern: "acid",
  },
] as const;

/**
 * Zonas de cobertura en Áncash para SEO local.
 */
export const COVERAGE_ZONES = [
  { name: "Huaraz", distance: "0 km", note: "Sede principal - visita técnica gratuita" },
  { name: "Carhuaz", distance: "34 km", note: "Visita técnica coordinada" },
  { name: "Yungay", distance: "55 km", note: "Visita técnica coordinada" },
  { name: "Caraz", distance: "67 km", note: "Callejón de Huaylas" },
  { name: "Recuay", distance: "12 km", note: "Zona cercana" },
  { name: "Huarí", distance: "30 km", note: "Sierra oriental" },
  { name: "Chiquián", distance: "100 km", note: "Zona alejada" },
  { name: "Casma", distance: "100 km", note: "Costa de Áncash" },
  { name: "Huarmey", distance: "150 km", note: "Costa de Áncash" },
  { name: "Chimbote", distance: "180 km", note: "Costa - entrega coordinada" },
];

/**
 * Calcula el estimado de precio basado en medidas reales.
 */
export function calculateQuote({
  widthCm,
  heightCm,
  projectType,
  glassType = "templado10",
  hardware = "premium",
  units = 1,
}: {
  widthCm: number;
  heightCm: number;
  projectType: ProductType;
  glassType?: GlassType;
  hardware?: HardwareTier;
  units?: number;
}) {
  const billedWidth = roundToFive(widthCm);
  const billedHeight = roundToFive(heightCm);
  const areaM2 = (billedWidth * billedHeight) / 10000;
  const basePricePerM2 = PRODUCT_PRICES[projectType].pricePerM2;
  const withGlass = basePricePerM2 * GLASS_TYPES[glassType].multiplier;
  const materialCost = withGlass * areaM2 * units;
  const hardwareCost = HARDWARE_TIERS[hardware].adder * units;
  const installationCost = materialCost * 0.18;
  const subtotal = materialCost + hardwareCost + installationCost;
  const total = subtotal * 1.18;

  return {
    billedWidth,
    billedHeight,
    areaM2: Number(areaM2.toFixed(2)),
    materialCost: Math.round(materialCost),
    hardwareCost,
    installationCost: Math.round(installationCost),
    total: Math.round(total),
    min: Math.round(total * 0.92),
    max: Math.round(total * 1.08),
    pricePerM2: Math.round(withGlass),
  };
}
