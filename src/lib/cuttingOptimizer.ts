/**
 * Algoritmos de optimización de cortes para minimizar chatarra
 *
 * CARACTERÍSTICAS:
 * - Múltiples tamaños de plancha (estándar + personalizadas)
 * - Planchas manuales (sobrantes reutilizables de trabajos anteriores)
 * - Agrupación por tipo de vidrio (cada tipo se calcula independiente)
 * - Comparación con/sin rotación (default: con rotación)
 * - Modo plancha vertical (orientación)
 * - SAW_KERF = 0 (cortes limpios)
 *
 * VIDRIO: Bin packing 2D con algoritmo Guillotine (cortes de extremo a extremo)
 * ALUMINIO: Bin packing 1D con First Fit Decreasing
 */

// ==================== VIDRIO (2D) ====================

export interface GlassPiece {
  id: string;
  width: number;  // cm
  height: number; // cm
  label?: string;
  glassType?: string; // "incoloro", "catedral", "bronce", "reflejante", "acido"
}

export interface GlassSheet {
  id: string;
  width: number;
  height: number;
  pieces: PlacedPiece[];
  waste: number; // cm² no usados
  sheetType: "standard" | "custom" | "remnant"; // tipo de plancha
  label?: string; // nombre personalizado (ej: "Sobra trabajo #123")
}

interface PlacedPiece extends GlassPiece {
  x: number;
  y: number;
  rotated: boolean;
}

interface FreeRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export const DEFAULT_SHEET_WIDTH = 330;
export const DEFAULT_SHEET_HEIGHT = 214;
export const DEFAULT_BAR_LENGTH = 596;
// SAW_KERF = 0 porque los cortes son limpios (no se pierde material por hoja de sierra)
const SAW_KERF = 0;

// Tamaños estándar de planchas disponibles
export interface SheetSize {
  id: string;
  name: string;
  width: number;
  height: number;
  enabled: boolean;
}

export const DEFAULT_SHEET_SIZES: SheetSize[] = [
  { id: "standard-330x214", name: "Plancha estándar 330×214", width: 330, height: 214, enabled: true },
  { id: "standard-244x183", name: "Plancha mediana 244×183", width: 244, height: 183, enabled: false },
  { id: "standard-183x122", name: "Plancha pequeña 183×122", width: 183, height: 122, enabled: false },
];

export interface GlassOptimizeOptions {
  sheetSizes?: SheetSize[]; // múltiples tamaños disponibles
  remnants?: SheetSize[]; // planchas manuales (sobrantes)
  allowRotation?: boolean; // default true
  verticalMode?: boolean; // orientación vertical de la plancha
}

/**
 * Resultado de comparación con/sin rotación
 */
export interface RotationComparison {
  withRotation: GlassOptimizeResult;
  withoutRotation: GlassOptimizeResult;
  recommendation: "with" | "without" | "equal";
  improvement: number; // % de mejora usando rotación (puede ser negativo)
}

export interface GlassOptimizeResult {
  sheets: GlassSheet[];
  totalPieces: number;
  placedPieces: number;
  totalArea: number;
  usedArea: number;
  wasteArea: number;
  wastePercent: number;
  sheetsUsed: number;
}

/**
 * Calcula el corte óptimo de piezas de vidrio en planchas.
 * Soporta múltiples tamaños de plancha + planchas manuales (sobrantes).
 *
 * @param pieces - Piezas a cortar
 * @param options - Configuración
 * @returns planchas usadas con piezas colocadas + métricas
 */
export function optimizeGlassCuts(
  pieces: GlassPiece[],
  options: GlassOptimizeOptions = {}
): GlassOptimizeResult {
  const sheetSizes = options.sheetSizes ?? DEFAULT_SHEET_SIZES.filter((s) => s.enabled);
  const remnants = options.remnants ?? [];
  const allowRotation = options.allowRotation ?? true;
  const verticalMode = options.verticalMode ?? false;

  // Combinar planchas disponibles: primero remnantes (sobrantes), luego estándar
  const availableSheets: { size: SheetSize; type: "standard" | "custom" | "remnant" }[] = [];

  // Remnantes primero (usar sobrantes antes que planchas nuevas)
  for (const remnant of remnants) {
    availableSheets.push({ size: remnant, type: "remnant" });
  }
  // Luego planchas estándar (infinitas, se crean según necesidad)
  for (const size of sheetSizes) {
    if (size.enabled) {
      availableSheets.push({ size, type: "standard" });
    }
  }

  // Si no hay planchas disponibles, usar default
  if (availableSheets.length === 0) {
    availableSheets.push({
      size: { id: "default", name: "Default", width: DEFAULT_SHEET_WIDTH, height: DEFAULT_SHEET_HEIGHT, enabled: true },
      type: "standard",
    });
  }

  // Ordenar piezas por área descendente (más grandes primero)
  const sorted = [...pieces].sort((a, b) => b.width * b.height - a.width * a.height);

  const sheets: GlassSheet[] = [];
  let placedCount = 0;

  for (const piece of sorted) {
    let placed = false;

    // Intentar colocar en planchas existentes
    for (const sheet of sheets) {
      if (tryPlacePiece(sheet, piece, allowRotation)) {
        placed = true;
        placedCount++;
        break;
      }
    }

    // Si no cupió, crear nueva plancha (probar remnantes primero, luego estándar)
    if (!placed) {
      for (const avail of availableSheets) {
        const newSheet: GlassSheet = {
          id: `${avail.size.id}-${sheets.length + 1}`,
          width: verticalMode ? avail.size.height : avail.size.width,
          height: verticalMode ? avail.size.width : avail.size.height,
          pieces: [],
          waste: (verticalMode ? avail.size.height : avail.size.width) * (verticalMode ? avail.size.width : avail.size.height),
          sheetType: avail.type,
          label: avail.size.name,
        };
        if (tryPlacePiece(newSheet, piece, allowRotation)) {
          sheets.push(newSheet);
          placedCount++;
          placed = true;
          break;
        }
      }
    }
  }

  // Calcular métricas
  const totalArea = pieces.reduce((s, p) => s + p.width * p.height, 0);
  const usedArea = sheets.reduce(
    (s, sheet) => s + sheet.pieces.reduce((s2, p) => s2 + p.width * p.height, 0),
    0
  );
  const wasteArea = sheets.reduce((s, sheet) => s + sheet.waste, 0);
  const totalSheetArea = sheets.reduce((s, sheet) => s + sheet.width * sheet.height, 0);

  return {
    sheets,
    totalPieces: pieces.length,
    placedPieces: placedCount,
    totalArea,
    usedArea,
    wasteArea,
    wastePercent: totalSheetArea > 0 ? (wasteArea / totalSheetArea) * 100 : 0,
    sheetsUsed: sheets.length,
  };
}

/**
 * Compara el resultado con rotación vs sin rotación.
 * Recomendación: usar el que tenga menos chatarra.
 *
 * @param pieces - Piezas a cortar
 * @param options - Configuración (sin allowRotation, se calcula ambos)
 * @returns comparación con recomendación
 */
export function compareWithWithoutRotation(
  pieces: GlassPiece[],
  options: Omit<GlassOptimizeOptions, "allowRotation"> = {}
): RotationComparison {
  const withRotation = optimizeGlassCuts(pieces, { ...options, allowRotation: true });
  const withoutRotation = optimizeGlassCuts(pieces, { ...options, allowRotation: false });

  let recommendation: "with" | "without" | "equal" = "equal";
  let improvement = 0;

  if (withRotation.wastePercent < withoutRotation.wastePercent) {
    recommendation = "with";
    improvement = withoutRotation.wastePercent - withRotation.wastePercent;
  } else if (withoutRotation.wastePercent < withRotation.wastePercent) {
    recommendation = "without";
    improvement = withRotation.wastePercent - withoutRotation.wastePercent;
  }

  return {
    withRotation,
    withoutRotation,
    recommendation,
    improvement,
  };
}

function tryPlacePiece(sheet: GlassSheet, piece: GlassPiece, allowRotation: boolean): boolean {
  const freeRects = calculateFreeRects(sheet);

  let bestFit: { rect: FreeRect; rotated: boolean; fitness: number } | null = null;

  for (const rect of freeRects) {
    // Sin rotar
    if (piece.width + SAW_KERF <= rect.width && piece.height + SAW_KERF <= rect.height) {
      const fitness = (piece.width * piece.height) / (rect.width * rect.height);
      if (!bestFit || fitness > bestFit.fitness) {
        bestFit = { rect, rotated: false, fitness };
      }
    }
    // Rotada (intercambiar width/height)
    if (allowRotation && piece.height + SAW_KERF <= rect.width && piece.width + SAW_KERF <= rect.height) {
      const fitness = (piece.width * piece.height) / (rect.width * rect.height);
      if (!bestFit || fitness > bestFit.fitness) {
        bestFit = { rect, rotated: true, fitness };
      }
    }
  }

  if (!bestFit) return false;

  const placed: PlacedPiece = {
    ...piece,
    x: bestFit.rect.x,
    y: bestFit.rect.y,
    rotated: bestFit.rotated,
    width: bestFit.rotated ? piece.height : piece.width,
    height: bestFit.rotated ? piece.width : piece.height,
  };

  sheet.pieces.push(placed);
  sheet.waste = calculateSheetWaste(sheet);
  return true;
}

function calculateFreeRects(sheet: GlassSheet): FreeRect[] {
  let free: FreeRect[] = [{
    x: 0,
    y: 0,
    width: sheet.width,
    height: sheet.height,
  }];

  for (const piece of sheet.pieces) {
    const newFree: FreeRect[] = [];
    for (const rect of free) {
      if (
        piece.x + piece.width <= rect.x ||
        piece.x >= rect.x + rect.width ||
        piece.y + piece.height <= rect.y ||
        piece.y >= rect.y + rect.height
      ) {
        newFree.push(rect);
        continue;
      }
      if (piece.y > rect.y) {
        newFree.push({ x: rect.x, y: rect.y, width: rect.width, height: piece.y - rect.y });
      }
      if (piece.y + piece.height < rect.y + rect.height) {
        newFree.push({
          x: rect.x,
          y: piece.y + piece.height,
          width: rect.width,
          height: rect.y + rect.height - (piece.y + piece.height),
        });
      }
      if (piece.x > rect.x) {
        newFree.push({ x: rect.x, y: rect.y, width: piece.x - rect.x, height: rect.height });
      }
      if (piece.x + piece.width < rect.x + rect.width) {
        newFree.push({
          x: piece.x + piece.width,
          y: rect.y,
          width: rect.x + rect.width - (piece.x + piece.width),
          height: rect.height,
        });
      }
    }
    free = mergeOverlappingRects(newFree);
  }

  return free.filter((r) => r.width > 0 && r.height > 0);
}

function mergeOverlappingRects(rects: FreeRect[]): FreeRect[] {
  return rects.filter((r1) => {
    return !rects.some((r2) => {
      if (r1 === r2) return false;
      return (
        r1.x >= r2.x &&
        r1.y >= r2.y &&
        r1.x + r1.width <= r2.x + r2.width &&
        r1.y + r1.height <= r2.y + r2.height
      );
    });
  });
}

function calculateSheetWaste(sheet: GlassSheet): number {
  const usedArea = sheet.pieces.reduce((s, p) => s + p.width * p.height, 0);
  return sheet.width * sheet.height - usedArea;
}

/**
 * Agrupa piezas por tipo de vidrio y optimiza cada grupo independientemente.
 * Así no se mezclan tipos de vidrio en la misma plancha.
 *
 * @param pieces - Piezas con glassType definido
 * @param options - Configuración
 * @returns resultados por tipo + total combinado
 */
export function optimizeGlassCutsByType(
  pieces: GlassPiece[],
  options: GlassOptimizeOptions = {}
): {
  byType: { type: string; result: GlassOptimizeResult }[];
  total: GlassOptimizeResult;
} {
  // Agrupar por glassType (default "sin especificar")
  const groups: Record<string, GlassPiece[]> = {};
  for (const piece of pieces) {
    const type = piece.glassType || "Sin especificar";
    if (!groups[type]) groups[type] = [];
    groups[type].push(piece);
  }

  const byType: { type: string; result: GlassOptimizeResult }[] = [];
  const allSheets: GlassSheet[] = [];
  let totalPieces = 0;
  let placedPieces = 0;
  let totalArea = 0;
  let usedArea = 0;
  let wasteArea = 0;
  let totalSheetArea = 0;

  for (const [type, groupPieces] of Object.entries(groups)) {
    const result = optimizeGlassCuts(groupPieces, options);
    byType.push({ type, result });

    allSheets.push(...result.sheets);
    totalPieces += result.totalPieces;
    placedPieces += result.placedPieces;
    totalArea += result.totalArea;
    usedArea += result.usedArea;
    wasteArea += result.wasteArea;
    totalSheetArea += result.sheets.reduce((s, sh) => s + sh.width * sh.height, 0);
  }

  return {
    byType,
    total: {
      sheets: allSheets,
      totalPieces,
      placedPieces,
      totalArea,
      usedArea,
      wasteArea,
      wastePercent: totalSheetArea > 0 ? (wasteArea / totalSheetArea) * 100 : 0,
      sheetsUsed: allSheets.length,
    },
  };
}

// ==================== ALUMINIO (1D) ====================

export interface AluminumCut {
  length: number; // cm
  label?: string;
}

export interface AluminumBar {
  totalLength: number;
  cuts: { length: number; label?: string }[];
  waste: number;
}

export interface AluminumOptimizeOptions {
  barLength?: number;
}

export function optimizeAluminumCuts(
  cuts: AluminumCut[],
  options: AluminumOptimizeOptions = {}
): {
  bars: AluminumBar[];
  totalCuts: number;
  placedCuts: number;
  totalLength: number;
  usedLength: number;
  wasteLength: number;
  wastePercent: number;
  barsUsed: number;
} {
  const barLength = options.barLength ?? DEFAULT_BAR_LENGTH;
  const sorted = [...cuts].sort((a, b) => b.length - a.length);
  const bars: AluminumBar[] = [];

  for (const cut of sorted) {
    if (cut.length > barLength) continue;

    let placed = false;
    for (const bar of bars) {
      const used = bar.cuts.reduce((s, c) => s + c.length, 0);
      if (used + cut.length + (bar.cuts.length > 0 ? SAW_KERF : 0) <= barLength) {
        bar.cuts.push({ length: cut.length, label: cut.label });
        bar.waste = barLength - bar.cuts.reduce((s, c) => s + c.length, 0);
        placed = true;
        break;
      }
    }

    if (!placed) {
      const newBar: AluminumBar = {
        totalLength: barLength,
        cuts: [{ length: cut.length, label: cut.label }],
        waste: barLength - cut.length,
      };
      bars.push(newBar);
    }
  }

  const totalLength = cuts.reduce((s, c) => s + c.length, 0);
  const usedLength = bars.reduce((s, b) => s + b.cuts.reduce((s2, c) => s2 + c.length, 0), 0);
  const wasteLength = bars.reduce((s, b) => s + b.waste, 0);
  const totalBarsLength = bars.length * barLength;

  return {
    bars,
    totalCuts: cuts.length,
    placedCuts: bars.reduce((s, b) => s + b.cuts.length, 0),
    totalLength,
    usedLength,
    wasteLength,
    wastePercent: totalBarsLength > 0 ? (wasteLength / totalBarsLength) * 100 : 0,
    barsUsed: bars.length,
  };
}

// ==================== UTILIDADES ====================

export function calculateGlassWeight(areaCm2: number, thicknessMm: number): number {
  const areaM2 = areaCm2 / 10000;
  return areaM2 * thicknessMm * 2.5;
}

export function calculateGlassCost(areaCm2: number, pricePerM2: number): number {
  const areaM2 = areaCm2 / 10000;
  return areaM2 * pricePerM2;
}

export const MATERIAL_DENSITIES = {
  vidrio: 2.5,
  aluminio: 2.7,
  acrilico: 1.2,
  policarbonato: 1.2,
};

// ==================== PARSER EXCEL/CSV ====================

/**
 * Parsea texto pegado desde Excel/CSV a piezas de vidrio.
 * Formato esperado (separado por tabuladores o comas):
 * etiqueta, ancho, alto, cantidad, tipo
 * o
 * ancho, alto, cantidad
 *
 * Ejemplo Excel (pegar con Ctrl+V):
 * Mampara  120  200  2  incoloro
 * Ventana  100  120  1  catedral
 */
export function parseExcelToPieces(text: string): GlassPiece[] {
  const lines = text.trim().split(/\r?\n/);
  const pieces: GlassPiece[] = [];

  lines.forEach((line, lineIdx) => {
    const trimmed = line.trim();
    if (!trimmed) return;

    // Detectar separador: tabulador, coma o espacio
    let parts: string[];
    if (trimmed.includes("\t")) {
      parts = trimmed.split("\t");
    } else if (trimmed.includes(",")) {
      parts = trimmed.split(",");
    } else if (trimmed.includes(";")) {
      parts = trimmed.split(";");
    } else {
      // Múltiples espacios
      parts = trimmed.split(/\s+/);
    }

    parts = parts.map((p) => p.trim()).filter(Boolean);

    // Detectar si la primera columna es texto (etiqueta) o número
    const firstIsNumber = !isNaN(Number(parts[0]));

    let label: string;
    let width: number;
    let height: number;
    let quantity: number = 1;
    let glassType: string | undefined;

    if (firstIsNumber) {
      // Formato: ancho, alto, [cantidad], [tipo]
      label = `Pieza ${lineIdx + 1}`;
      width = Number(parts[0]);
      height = Number(parts[1]);
      if (parts[2] && !isNaN(Number(parts[2]))) quantity = Number(parts[2]);
      if (parts[3]) glassType = parts[3];
    } else {
      // Formato: etiqueta, ancho, alto, [cantidad], [tipo]
      label = parts[0];
      width = Number(parts[1]);
      height = Number(parts[2]);
      if (parts[3] && !isNaN(Number(parts[3]))) quantity = Number(parts[3]);
      if (parts[4]) glassType = parts[4];
    }

    if (width > 0 && height > 0) {
      for (let i = 0; i < quantity; i++) {
        pieces.push({
          id: `imported-${lineIdx}-${i}`,
          width,
          height,
          label,
          glassType,
        });
      }
    }
  });

  return pieces;
}

/**
 * Parsea texto pegado desde Excel/CSV a cortes de aluminio.
 * Formato: etiqueta, longitud, cantidad
 * o
 * longitud, cantidad
 */
export function parseExcelToCuts(text: string): AluminumCut[] {
  const lines = text.trim().split(/\r?\n/);
  const cuts: AluminumCut[] = [];

  lines.forEach((line, lineIdx) => {
    const trimmed = line.trim();
    if (!trimmed) return;

    let parts: string[];
    if (trimmed.includes("\t")) {
      parts = trimmed.split("\t");
    } else if (trimmed.includes(",")) {
      parts = trimmed.split(",");
    } else if (trimmed.includes(";")) {
      parts = trimmed.split(";");
    } else {
      parts = trimmed.split(/\s+/);
    }

    parts = parts.map((p) => p.trim()).filter(Boolean);
    const firstIsNumber = !isNaN(Number(parts[0]));

    let label: string;
    let length: number;
    let quantity: number = 1;

    if (firstIsNumber) {
      label = `Corte ${lineIdx + 1}`;
      length = Number(parts[0]);
      if (parts[1] && !isNaN(Number(parts[1]))) quantity = Number(parts[1]);
    } else {
      label = parts[0];
      length = Number(parts[1]);
      if (parts[2] && !isNaN(Number(parts[2]))) quantity = Number(parts[2]);
    }

    if (length > 0) {
      for (let i = 0; i < quantity; i++) {
        cuts.push({ length, label });
      }
    }
  });

  return cuts;
}
