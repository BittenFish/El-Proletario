"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Scissors,
  Plus,
  Trash2,
  Calculator,
  Layers,
  AlertCircle,
  CheckCircle2,
  Copy,
  Printer,
  Save,
  FolderOpen,
  Weight,
  DollarSign,
  Settings,
  RotateCw,
  Upload,
  X,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  optimizeGlassCuts,
  optimizeGlassCutsByType,
  optimizeAluminumCuts,
  compareWithWithoutRotation,
  calculateGlassWeight,
  calculateGlassCost,
  parseExcelToPieces,
  parseExcelToCuts,
  DEFAULT_SHEET_WIDTH,
  DEFAULT_SHEET_HEIGHT,
  DEFAULT_BAR_LENGTH,
  DEFAULT_SHEET_SIZES,
  type GlassPiece,
  type AluminumCut,
  type SheetSize,
} from "@/lib/cuttingOptimizer";

type Tab = "vidrio" | "aluminio";

interface PieceItem {
  id: string;
  width: string;
  height: string;
  quantity: number;
  label: string;
  glassType: string;
}

interface CutItem {
  id: string;
  length: string;
  quantity: number;
  label: string;
}

interface Remnant {
  id: string;
  name: string;
  width: number;
  height: number;
}

const PROJECTS_KEY = "el_proletario_cut_projects";
const GLASS_TYPES = ["Incoloro", "Catedral", "Bronce", "Reflejante", "Ácido", "Sin especificar"];

export function CalculadoraCortes() {
  const [tab, setTab] = useState<Tab>("vidrio");

  // Configuración de planchas
  const [sheetSizes, setSheetSizes] = useState<SheetSize[]>(DEFAULT_SHEET_SIZES);
  const [customSheetWidth, setCustomSheetWidth] = useState(DEFAULT_SHEET_WIDTH);
  const [customSheetHeight, setCustomSheetHeight] = useState(DEFAULT_SHEET_HEIGHT);
  const [barLength, setBarLength] = useState(DEFAULT_BAR_LENGTH);
  const [showConfig, setShowConfig] = useState(false);

  // Planchas manuales (sobrantes)
  const [remnants, setRemnants] = useState<Remnant[]>([]);
  const [newRemnantName, setNewRemnantName] = useState("");
  const [newRemnantW, setNewRemnantW] = useState("");
  const [newRemnantH, setNewRemnantH] = useState("");

  // Opciones de optimización
  const [allowRotation, setAllowRotation] = useState(true); // default: con rotación
  const [verticalMode, setVerticalMode] = useState(false);
  const [showComparison, setShowComparison] = useState(false);

  // Piezas de vidrio
  const [pieces, setPieces] = useState<PieceItem[]>([
    { id: "1", width: "120", height: "200", quantity: 2, label: "Mampara", glassType: "Incoloro" },
  ]);

  // Cortes de aluminio
  const [cuts, setCuts] = useState<CutItem[]>([
    { id: "1", length: "180", quantity: 4, label: "Vertical" },
  ]);

  // Resultado
  const [result, setResult] = useState<any>(null);
  const [comparison, setComparison] = useState<any>(null);

  // Costo y peso
  const [pricePerM2, setPricePerM2] = useState("250");
  const [glassThickness, setGlassThickness] = useState("6");

  // Importar Excel
  const [showImport, setShowImport] = useState(false);
  const [importText, setImportText] = useState("");

  // Proyectos guardados
  const [showProjects, setShowProjects] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [savedProjects, setSavedProjects] = useState<any[]>([]);

  // ====== VIDRIO ======
  const addPiece = () => {
    setPieces([...pieces, { id: Date.now().toString(), width: "", height: "", quantity: 1, label: "", glassType: "Incoloro" }]);
  };
  const updatePiece = (id: string, field: keyof PieceItem, value: string | number) => {
    setPieces(pieces.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };
  const removePiece = (id: string) => {
    setPieces(pieces.filter((p) => p.id !== id));
  };

  const calculateGlass = () => {
    const allPieces: GlassPiece[] = [];
    pieces.forEach((p, idx) => {
      const w = Number(p.width);
      const h = Number(p.height);
      if (w > 0 && h > 0) {
        for (let i = 0; i < p.quantity; i++) {
          allPieces.push({
            id: `${p.id}-${i}`,
            width: w,
            height: h,
            label: p.label || `Pieza ${idx + 1}`,
            glassType: p.glassType || "Sin especificar",
          });
        }
      }
    });
    if (allPieces.length === 0) return;

    const enabledSizes = sheetSizes.filter((s) => s.enabled);
    const remnantSizes: SheetSize[] = remnants.map((r) => ({
      id: `remnant-${r.id}`,
      name: r.name,
      width: r.width,
      height: r.height,
      enabled: true,
    }));

    // Si hay piezas con diferentes tipos de vidrio, agrupar
    const hasMultipleTypes = new Set(allPieces.map((p) => p.glassType)).size > 1;

    if (hasMultipleTypes) {
      // Agrupar por tipo
      const grouped = optimizeGlassCutsByType(allPieces, {
        sheetSizes: enabledSizes,
        remnants: remnantSizes,
        allowRotation,
        verticalMode,
      });
      setResult({ type: "vidrio", grouped: true, ...grouped.total, byType: grouped.byType });
    } else {
      // Sin agrupar (un solo tipo)
      const res = optimizeGlassCuts(allPieces, {
        sheetSizes: enabledSizes,
        remnants: remnantSizes,
        allowRotation,
        verticalMode,
      });
      setResult({ type: "vidrio", grouped: false, ...res });
    }

    // Comparar con/sin rotación si está activado
    if (showComparison) {
      const comp = compareWithWithoutRotation(allPieces, {
        sheetSizes: enabledSizes,
        remnants: remnantSizes,
        verticalMode,
      });
      setComparison(comp);
    }
  };

  // ====== ALUMINIO ======
  const addCut = () => {
    setCuts([...cuts, { id: Date.now().toString(), length: "", quantity: 1, label: "" }]);
  };
  const updateCut = (id: string, field: keyof CutItem, value: string | number) => {
    setCuts(cuts.map((c) => (c.id === id ? { ...c, [field]: value } : c)));
  };
  const removeCut = (id: string) => {
    setCuts(cuts.filter((c) => c.id !== id));
  };

  const calculateAluminum = () => {
    const allCuts: AluminumCut[] = [];
    cuts.forEach((c, idx) => {
      const l = Number(c.length);
      if (l > 0) {
        for (let i = 0; i < c.quantity; i++) {
          allCuts.push({ length: l, label: c.label || `Corte ${idx + 1}` });
        }
      }
    });
    if (allCuts.length === 0) return;
    const res = optimizeAluminumCuts(allCuts, { barLength });
    setResult({ type: "aluminio", ...res });
  };

  // ====== IMPORTAR EXCEL ======
  const handleImport = () => {
    if (!importText.trim()) {
      alert("Pega tu lista de piezas primero");
      return;
    }

    if (tab === "vidrio") {
      const parsed = parseExcelToPieces(importText);
      if (parsed.length === 0) {
        alert("No se pudieron parsear piezas. Revisa el formato.");
        return;
      }
      // Convertir a PieceItem (agrupando duplicados)
      const grouped: Record<string, PieceItem> = {};
      parsed.forEach((p) => {
        const key = `${p.label}-${p.width}-${p.height}-${p.glassType || ""}`;
        if (grouped[key]) {
          grouped[key].quantity += 1;
        } else {
          grouped[key] = {
            id: Date.now().toString() + Math.random(),
            width: String(p.width),
            height: String(p.height),
            quantity: 1,
            label: p.label || "",
            glassType: p.glassType || "Incoloro",
          };
        }
      });
      setPieces(Object.values(grouped));
      alert(`${parsed.length} piezas importadas correctamente`);
    } else {
      const parsed = parseExcelToCuts(importText);
      if (parsed.length === 0) {
        alert("No se pudieron parsear cortes. Revisa el formato.");
        return;
      }
      const grouped: Record<string, CutItem> = {};
      parsed.forEach((c) => {
        const key = `${c.label}-${c.length}`;
        if (grouped[key]) {
          grouped[key].quantity += 1;
        } else {
          grouped[key] = {
            id: Date.now().toString() + Math.random(),
            length: String(c.length),
            quantity: 1,
            label: c.label || "",
          };
        }
      });
      setCuts(Object.values(grouped));
      alert(`${parsed.length} cortes importados correctamente`);
    }

    setImportText("");
    setShowImport(false);
  };

  // ====== REMNANTS (SOBRANTES) ======
  const addRemnant = () => {
    const w = Number(newRemnantW);
    const h = Number(newRemnantH);
    if (w > 0 && h > 0) {
      setRemnants([...remnants, {
        id: Date.now().toString(),
        name: newRemnantName || `Sobra ${remnants.length + 1}`,
        width: w,
        height: h,
      }]);
      setNewRemnantName("");
      setNewRemnantW("");
      setNewRemnantH("");
    }
  };

  const removeRemnant = (id: string) => {
    setRemnants(remnants.filter((r) => r.id !== id));
  };

  // ====== UTILIDADES ======
  const copyResult = () => {
    if (!result) return;
    let text = "";
    if (result.type === "vidrio") {
      text = `🪟 CORTES DE VIDRIO - El Proletario\n\n`;
      text += `Planchas usadas: ${result.sheetsUsed}\n`;
      text += `Piezas colocadas: ${result.placedPieces}/${result.totalPieces}\n`;
      text += `Aprovechamiento: ${(100 - result.wastePercent).toFixed(1)}%\n`;
      text += `Chatarra: ${result.wasteArea.toFixed(0)} cm² (${result.wastePercent.toFixed(1)}%)\n`;

      const totalAreaM2 = result.usedArea / 10000;
      const thickness = Number(glassThickness);
      const weight = calculateGlassWeight(result.usedArea, thickness);
      const cost = calculateGlassCost(result.usedArea, Number(pricePerM2));
      text += `Área total: ${totalAreaM2.toFixed(2)} m²\n`;
      text += `Peso estimado: ${weight.toFixed(1)} kg (vidrio ${thickness}mm)\n`;
      text += `Costo estimado: S/ ${cost.toFixed(2)} (a S/ ${pricePerM2}/m²)\n\n`;

      result.sheets.forEach((sheet: any, i: number) => {
        text += `\n*Plancha ${i + 1}* (${sheet.width}×${sheet.height} cm) ${sheet.sheetType === "remnant" ? "[SOBRA]" : ""}\n`;
        sheet.pieces.forEach((p: any) => {
          text += `  • ${p.label}: ${p.width}×${p.height} cm en (${p.x.toFixed(0)}, ${p.y.toFixed(0)})${p.rotated ? " [rotada]" : ""}\n`;
        });
      });

      if (result.grouped && result.byType) {
        text += `\n\n*DETALLE POR TIPO DE VIDRIO:*\n`;
        result.byType.forEach((bt: any) => {
          text += `\n${bt.type}: ${bt.result.sheetsUsed} plancha(s), ${bt.result.placedPieces}/${bt.result.totalPieces} piezas, ${bt.result.wastePercent.toFixed(1)}% chatarra\n`;
        });
      }
    } else {
      text = `📏 CORTES DE ALUMINIO - El Proletario\n\n`;
      text += `Barra: ${barLength} cm\n`;
      text += `Barras usadas: ${result.barsUsed}\n`;
      text += `Cortes: ${result.placedCuts}/${result.totalCuts}\n`;
      text += `Aprovechamiento: ${(100 - result.wastePercent).toFixed(1)}%\n`;
      text += `Chatarra total: ${result.wasteLength.toFixed(0)} cm (${result.wastePercent.toFixed(1)}%)\n\n`;
      result.bars.forEach((bar: any, i: number) => {
        text += `\n*Barra ${i + 1}* - Chatarra: ${bar.waste.toFixed(0)} cm\n`;
        bar.cuts.forEach((c: any) => {
          text += `  • ${c.length} cm${c.label ? ` (${c.label})` : ""}\n`;
        });
      });
    }
    navigator.clipboard.writeText(text);
    alert("¡Resultado copiado al portapapeles!");
  };

  const printResult = () => {
    if (!result) return;
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    let html = `
      <!DOCTYPE html>
      <html><head><title>Cortes - El Proletario</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 800px; margin: 40px auto; padding: 20px; }
        h1 { color: #064e3b; text-align: center; border-bottom: 3px solid #064e3b; padding-bottom: 10px; }
        h2 { color: #064e3b; margin-top: 30px; }
        .sheet { border: 2px solid #064e3b; margin: 20px 0; padding: 15px; border-radius: 8px; }
        .sheet-title { font-weight: bold; color: #064e3b; margin-bottom: 10px; }
        .remanente { background: #fef3c7; border-color: #f59e0b; }
        table { width: 100%; border-collapse: collapse; margin: 10px 0; }
        th, td { border: 1px solid #ccc; padding: 8px; text-align: left; font-size: 12px; }
        th { background: #064e3b; color: white; }
        .stats { background: #f0fdf4; padding: 15px; border-radius: 8px; margin: 20px 0; }
        .visual { position: relative; background: #f9fafb; border: 1px solid #ccc; margin: 10px 0; }
        @media print { body { margin: 0; } }
      </style></head><body>
      <h1>🪟 Plan de Cortes - El Proletario</h1>
      <p style="text-align:center; color:#666;">
        Generado: ${new Date().toLocaleString("es-PE")}
        ${verticalMode ? " · Modo vertical" : ""}
        ${allowRotation ? " · Con rotación" : " · Sin rotación"}
      </p>
    `;

    if (result.type === "vidrio") {
      html += `
        <div class="stats">
          <p><strong>Planchas usadas:</strong> ${result.sheetsUsed}</p>
          <p><strong>Piezas colocadas:</strong> ${result.placedPieces}/${result.totalPieces}</p>
          <p><strong>Aprovechamiento:</strong> ${(100 - result.wastePercent).toFixed(1)}%</p>
          <p><strong>Chatarra:</strong> ${result.wasteArea.toFixed(0)} cm²</p>
          <p><strong>Peso estimado:</strong> ${calculateGlassWeight(result.usedArea, Number(glassThickness)).toFixed(1)} kg (vidrio ${glassThickness}mm)</p>
          <p><strong>Costo estimado:</strong> S/ ${calculateGlassCost(result.usedArea, Number(pricePerM2)).toFixed(2)}</p>
        </div>
      `;

      result.sheets.forEach((sheet: any, i: number) => {
        const ratio = sheet.height / sheet.width;
        const height = 300;
        const width = height / ratio;
        const isRemnant = sheet.sheetType === "remnant";
        html += `<div class="sheet ${isRemnant ? "remanente" : ""}">
          <div class="sheet-title">
            Plancha ${i + 1} (${sheet.width}×${sheet.height} cm)
            ${isRemnant ? " ⚠ USANDO SOBRA" : ""}
            ${sheet.pieces.some((p: any) => p.rotated) ? " · Con piezas rotadas" : ""}
          </div>
          <div class="visual" style="width:${width}px; height:${height}px; position:relative;">`;
        const colors = ["#10b981", "#f59e0b", "#3b82f6", "#ef4444", "#8b5cf6", "#ec4899"];
        sheet.pieces.forEach((p: any, j: number) => {
          const xPct = (p.x / sheet.width) * 100;
          const yPct = (p.y / sheet.height) * 100;
          const wPct = (p.width / sheet.width) * 100;
          const hPct = (p.height / sheet.height) * 100;
          html += `<div style="position:absolute; left:${xPct}%; top:${yPct}%; width:${wPct}%; height:${hPct}%; background:${colors[j % colors.length]}; border:1px solid white; color:white; font-size:10px; display:flex; align-items:center; justify-content:center; font-weight:bold;">${j + 1}</div>`;
        });
        html += `</div>
          <table>
            <tr><th>#</th><th>Etiqueta</th><th>Dimensiones</th><th>Posición</th><th>Tipo</th></tr>`;
        sheet.pieces.forEach((p: any, j: number) => {
          html += `<tr><td>${j + 1}</td><td>${p.label}</td><td>${p.width}×${p.height} cm${p.rotated ? " (rotada)" : ""}</td><td>(${p.x.toFixed(0)}, ${p.y.toFixed(0)})</td><td>${p.glassType || "—"}</td></tr>`;
        });
        html += `</table></div>`;
      });

      if (result.grouped && result.byType) {
        html += `<h2>📊 Resumen por tipo de vidrio</h2><table>
          <tr><th>Tipo</th><th>Planchas</th><th>Piezas</th><th>Chatarra</th></tr>`;
        result.byType.forEach((bt: any) => {
          html += `<tr><td>${bt.type}</td><td>${bt.result.sheetsUsed}</td><td>${bt.result.placedPieces}/${bt.result.totalPieces}</td><td>${bt.result.wastePercent.toFixed(1)}%</td></tr>`;
        });
        html += `</table>`;
      }
    } else {
      html += `
        <div class="stats">
          <p><strong>Barra:</strong> ${barLength} cm</p>
          <p><strong>Barras usadas:</strong> ${result.barsUsed}</p>
          <p><strong>Cortes:</strong> ${result.placedCuts}/${result.totalCuts}</p>
          <p><strong>Aprovechamiento:</strong> ${(100 - result.wastePercent).toFixed(1)}%</p>
          <p><strong>Chatarra total:</strong> ${result.wasteLength.toFixed(0)} cm</p>
        </div>
      `;
      result.bars.forEach((bar: any, i: number) => {
        html += `<div class="sheet">
          <div class="sheet-title">Barra ${i + 1} - Chatarra: ${bar.waste.toFixed(0)} cm</div>
          <table><tr><th>#</th><th>Longitud</th><th>Etiqueta</th></tr>`;
        bar.cuts.forEach((c: any, j: number) => {
          html += `<tr><td>${j + 1}</td><td>${c.length} cm</td><td>${c.label || "—"}</td></tr>`;
        });
        html += `</table></div>`;
      });
    }

    html += `<p style="text-align:center; color:#666; margin-top:30px; font-size:12px;">
      Vidrios y Aluminios "El Proletario" - Huaraz, Áncash<br>
      Jr. José de la Mar 727 · WhatsApp: 937 339 125
    </p></body></html>`;

    printWindow.document.write(html);
    printWindow.document.close();
    setTimeout(() => printWindow.print(), 500);
  };

  const saveProject = () => {
    if (!projectName.trim()) {
      alert("Ponle un nombre al proyecto");
      return;
    }
    const project = {
      id: Date.now().toString(),
      name: projectName,
      date: new Date().toISOString(),
      tab,
      pieces: tab === "vidrio" ? pieces : undefined,
      cuts: tab === "aluminio" ? cuts : undefined,
      sheetSizes,
      remnants,
      barLength,
      allowRotation,
      verticalMode,
    };
    const newProjects = [project, ...savedProjects].slice(0, 20);
    setSavedProjects(newProjects);
    if (typeof window !== "undefined") {
      localStorage.setItem(PROJECTS_KEY, JSON.stringify(newProjects));
    }
    setProjectName("");
    alert(`Proyecto "${project.name}" guardado`);
  };

  const loadProject = (project: any) => {
    setTab(project.tab);
    if (project.pieces) setPieces(project.pieces);
    if (project.cuts) setCuts(project.cuts);
    if (project.sheetSizes) setSheetSizes(project.sheetSizes);
    if (project.remnants) setRemnants(project.remnants);
    if (project.barLength) setBarLength(project.barLength);
    if (project.allowRotation !== undefined) setAllowRotation(project.allowRotation);
    if (project.verticalMode !== undefined) setVerticalMode(project.verticalMode);
    setShowProjects(false);
  };

  const deleteProject = (id: string) => {
    const newProjects = savedProjects.filter((p) => p.id !== id);
    setSavedProjects(newProjects);
    if (typeof window !== "undefined") {
      localStorage.setItem(PROJECTS_KEY, JSON.stringify(newProjects));
    }
  };

  return (
    <section id="calculadora-cortes" className="py-20 lg:py-28 bg-muted/30 relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/15 text-accent-foreground text-sm font-semibold mb-4">
            <Scissors className="w-4 h-4" />
            Herramienta interna - Solo admin
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-3">
            Calculadora de <span className="text-gradient-teal">cortes optimizados</span>
          </h2>
          <p className="text-muted-foreground">
            Optimiza planchas de vidrio y barras de aluminio. Multi-tamaño, planchas manuales (sobrantes),
            agrupar por tipo, importar desde Excel y comparar con/sin rotación.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-6">
          <button
            onClick={() => setTab("vidrio")}
            className={cn(
              "px-6 py-2.5 rounded-full text-sm font-semibold transition-all",
              tab === "vidrio" ? "bg-primary text-primary-foreground shadow-md" : "bg-card border border-border hover:border-primary/40"
            )}
          >
            🪟 Vidrio
          </button>
          <button
            onClick={() => setTab("aluminio")}
            className={cn(
              "px-6 py-2.5 rounded-full text-sm font-semibold transition-all",
              tab === "aluminio" ? "bg-primary text-primary-foreground shadow-md" : "bg-card border border-border hover:border-primary/40"
            )}
          >
            📏 Aluminio
          </button>
        </div>

        {/* Barra de acciones rápidas */}
        <div className="max-w-5xl mx-auto mb-4 flex flex-wrap gap-2 justify-center">
          <Button onClick={() => setShowImport(!showImport)} variant="outline" size="sm" className="rounded-full">
            <Upload className="w-4 h-4 mr-1" />
            Importar Excel
          </Button>
          {tab === "vidrio" && (
            <>
              <Button onClick={() => setShowConfig(!showConfig)} variant="outline" size="sm" className="rounded-full">
                <Settings className="w-4 h-4 mr-1" />
                Planchas
              </Button>
              <Button
                onClick={() => setAllowRotation(!allowRotation)}
                variant={allowRotation ? "default" : "outline"}
                size="sm"
                className="rounded-full"
              >
                <RotateCw className="w-4 h-4 mr-1" />
                Rotación: {allowRotation ? "ON" : "OFF"}
              </Button>
              <Button
                onClick={() => setVerticalMode(!verticalMode)}
                variant={verticalMode ? "default" : "outline"}
                size="sm"
                className="rounded-full"
              >
                Modo: {verticalMode ? "Vertical" : "Horizontal"}
              </Button>
              <Button
                onClick={() => setShowComparison(!showComparison)}
                variant={showComparison ? "default" : "outline"}
                size="sm"
                className="rounded-full"
              >
                <RefreshCw className="w-4 h-4 mr-1" />
                Comparar rotación
              </Button>
            </>
          )}
          {tab === "aluminio" && (
            <Button onClick={() => setShowConfig(!showConfig)} variant="outline" size="sm" className="rounded-full">
              <Settings className="w-4 h-4 mr-1" />
              Barra: {barLength} cm
            </Button>
          )}
        </div>

        {/* Importar Excel */}
        <AnimatePresence>
          {showImport && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="max-w-5xl mx-auto mb-4"
            >
              <div className="rounded-2xl border border-border bg-card p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-sm flex items-center gap-2">
                    <Upload className="w-4 h-4 text-primary" />
                    Importar desde Excel
                  </h3>
                  <button onClick={() => setShowImport(false)} className="p-1 hover:bg-muted rounded">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-muted-foreground mb-2">
                  Copia celdas desde Excel (Ctrl+C) y pégalas aquí (Ctrl+V). Formato:{" "}
                  {tab === "vidrio" ? "etiqueta, ancho, alto, cantidad, tipo" : "etiqueta, longitud, cantidad"}
                </p>
                <textarea
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  placeholder={tab === "vidrio"
                    ? "Mampara\t120\t200\t2\tIncoloro\nVentana\t100\t120\t1\tCatedral"
                    : "Vertical\t180\t4\nHorizontal\t120\t2"
                  }
                  rows={5}
                  className="w-full px-3 py-2 text-sm font-mono bg-background border border-border rounded-lg focus:outline-none focus:border-primary resize-none"
                />
                <Button onClick={handleImport} size="sm" className="rounded-full mt-2">
                  <Upload className="w-4 h-4 mr-1" />
                  Importar {tab === "vidrio" ? "piezas" : "cortes"}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Configuración de planchas */}
        <AnimatePresence>
          {showConfig && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="max-w-5xl mx-auto mb-4"
            >
              <div className="rounded-2xl border border-border bg-card p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-sm flex items-center gap-2">
                    <Settings className="w-4 h-4 text-primary" />
                    {tab === "vidrio" ? "Configuración de planchas" : "Configuración de barra"}
                  </h3>
                  <button onClick={() => setShowConfig(false)} className="p-1 hover:bg-muted rounded">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {tab === "vidrio" ? (
                  <>
                    {/* Tamaños de plancha disponibles */}
                    <p className="text-xs font-semibold text-muted-foreground mb-2">Tamaños de plancha disponibles:</p>
                    <div className="space-y-2 mb-4">
                      {sheetSizes.map((size) => (
                        <div key={size.id} className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                          <div>
                            <p className="text-sm font-medium">{size.name}</p>
                            <p className="text-xs text-muted-foreground">{size.width}×{size.height} cm</p>
                          </div>
                          <button
                            onClick={() => setSheetSizes(sheetSizes.map((s) => s.id === size.id ? { ...s, enabled: !s.enabled } : s))}
                            className={cn(
                              "relative w-10 h-5 rounded-full transition-colors",
                              size.enabled ? "bg-primary" : "bg-muted-foreground/30"
                            )}
                          >
                            <span className={cn(
                              "absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform",
                              size.enabled ? "translate-x-5" : "translate-x-0.5"
                            )} />
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Planchas manuales (sobrantes) */}
                    <p className="text-xs font-semibold text-muted-foreground mb-2">Planchas manuales (sobrantes):</p>
                    <div className="space-y-2 mb-3">
                      {remnants.map((r) => (
                        <div key={r.id} className="flex items-center justify-between p-2 rounded-lg bg-amber-50 border border-amber-200">
                          <div>
                            <p className="text-sm font-medium">📦 {r.name}</p>
                            <p className="text-xs text-amber-700">{r.width}×{r.height} cm</p>
                          </div>
                          <button
                            onClick={() => removeRemnant(r.id)}
                            className="p-1 text-red-600 hover:bg-red-50 rounded"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                      {remnants.length === 0 && (
                        <p className="text-xs text-muted-foreground italic">No hay sobrantes registrados</p>
                      )}
                    </div>

                    {/* Agregar sobrante */}
                    <div className="grid grid-cols-4 gap-2">
                      <input
                        type="text"
                        value={newRemnantName}
                        onChange={(e) => setNewRemnantName(e.target.value)}
                        placeholder="Nombre"
                        className="px-2 py-1.5 text-xs border border-border rounded bg-background"
                      />
                      <input
                        type="number"
                        value={newRemnantW}
                        onChange={(e) => setNewRemnantW(e.target.value)}
                        placeholder="Ancho"
                        className="px-2 py-1.5 text-xs border border-border rounded bg-background"
                      />
                      <input
                        type="number"
                        value={newRemnantH}
                        onChange={(e) => setNewRemnantH(e.target.value)}
                        placeholder="Alto"
                        className="px-2 py-1.5 text-xs border border-border rounded bg-background"
                      />
                      <Button onClick={addRemnant} size="sm" variant="outline" className="rounded-full text-xs">
                        <Plus className="w-3 h-3 mr-1" />
                        Sobrante
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs uppercase text-muted-foreground block mb-1">Longitud barra (cm)</label>
                      <Input
                        type="number"
                        value={barLength}
                        onChange={(e) => setBarLength(Number(e.target.value))}
                        className="h-9"
                      />
                    </div>
                    <div className="flex items-end">
                      <Button
                        onClick={() => setBarLength(DEFAULT_BAR_LENGTH)}
                        variant="ghost"
                        size="sm"
                        className="rounded-full text-xs"
                      >
                        Restaurar default ({DEFAULT_BAR_LENGTH} cm)
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Input */}
          <div className="rounded-3xl border border-border bg-card p-6">
            {tab === "vidrio" ? (
              <>
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-primary" />
                  Piezas de vidrio a cortar
                </h3>
                <p className="text-xs text-muted-foreground mb-4">
                  {sheetSizes.filter((s) => s.enabled).length} tamaño(s) habilitado(s) ·
                  {remnants.length} sobrante(s) ·
                  {allowRotation ? " Con rotación" : " Sin rotación"} ·
                  {verticalMode ? " Modo vertical" : " Modo horizontal"}
                </p>

                <div className="space-y-3 mb-4 max-h-96 overflow-y-auto">
                  {pieces.map((piece) => (
                    <div key={piece.id} className="rounded-xl border border-border p-3 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          value={piece.label}
                          onChange={(e) => updatePiece(piece.id, "label", e.target.value)}
                          placeholder="Etiqueta"
                          className="flex-1 px-2 py-1 text-sm bg-background border border-border rounded focus:outline-none focus:border-primary"
                        />
                        <select
                          value={piece.glassType}
                          onChange={(e) => updatePiece(piece.id, "glassType", e.target.value)}
                          className="px-2 py-1 text-xs border border-border rounded bg-background"
                        >
                          {GLASS_TYPES.map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                        <button
                          onClick={() => removePiece(piece.id)}
                          className="p-1 text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label className="text-[10px] uppercase text-muted-foreground">Ancho (cm)</label>
                          <Input
                            type="number"
                            value={piece.width}
                            onChange={(e) => updatePiece(piece.id, "width", e.target.value)}
                            placeholder="120"
                            className="h-8 text-sm"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] uppercase text-muted-foreground">Alto (cm)</label>
                          <Input
                            type="number"
                            value={piece.height}
                            onChange={(e) => updatePiece(piece.id, "height", e.target.value)}
                            placeholder="200"
                            className="h-8 text-sm"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] uppercase text-muted-foreground">Cantidad</label>
                          <Input
                            type="number"
                            min="1"
                            value={piece.quantity}
                            onChange={(e) => updatePiece(piece.id, "quantity", Number(e.target.value))}
                            className="h-8 text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Button onClick={addPiece} variant="outline" size="sm" className="rounded-full flex-1">
                    <Plus className="w-4 h-4 mr-1" />
                    Agregar pieza
                  </Button>
                  <Button onClick={calculateGlass} size="sm" className="rounded-full flex-1">
                    <Calculator className="w-4 h-4 mr-1" />
                    Calcular
                  </Button>
                </div>

                {/* Costo y peso */}
                <div className="mt-4 p-3 rounded-xl bg-muted/50 space-y-2">
                  <p className="text-xs font-semibold text-muted-foreground">Cálculos adicionales (opcional)</p>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] uppercase text-muted-foreground flex items-center gap-1">
                        <DollarSign className="w-3 h-3" /> Precio S//m²
                      </label>
                      <Input
                        type="number"
                        value={pricePerM2}
                        onChange={(e) => setPricePerM2(e.target.value)}
                        className="h-8 text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase text-muted-foreground flex items-center gap-1">
                        <Weight className="w-3 h-3" /> Espesor (mm)
                      </label>
                      <Input
                        type="number"
                        value={glassThickness}
                        onChange={(e) => setGlassThickness(e.target.value)}
                        className="h-8 text-sm"
                      />
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-primary" />
                  Cortes de aluminio
                </h3>
                <p className="text-xs text-muted-foreground mb-4">
                  Barra: {barLength} cm · Cortes limpios
                </p>

                <div className="space-y-3 mb-4 max-h-96 overflow-y-auto">
                  {cuts.map((cut) => (
                    <div key={cut.id} className="rounded-xl border border-border p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <input
                          type="text"
                          value={cut.label}
                          onChange={(e) => updateCut(cut.id, "label", e.target.value)}
                          placeholder="Etiqueta (ej: Vertical)"
                          className="flex-1 px-2 py-1 text-sm bg-background border border-border rounded focus:outline-none focus:border-primary"
                        />
                        <button
                          onClick={() => removeCut(cut.id)}
                          className="ml-2 p-1 text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[10px] uppercase text-muted-foreground">Longitud (cm)</label>
                          <Input
                            type="number"
                            value={cut.length}
                            onChange={(e) => updateCut(cut.id, "length", e.target.value)}
                            placeholder="180"
                            className="h-8 text-sm"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] uppercase text-muted-foreground">Cantidad</label>
                          <Input
                            type="number"
                            min="1"
                            value={cut.quantity}
                            onChange={(e) => updateCut(cut.id, "quantity", Number(e.target.value))}
                            className="h-8 text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Button onClick={addCut} variant="outline" size="sm" className="rounded-full flex-1">
                    <Plus className="w-4 h-4 mr-1" />
                    Agregar corte
                  </Button>
                  <Button onClick={calculateAluminum} size="sm" className="rounded-full flex-1">
                    <Calculator className="w-4 h-4 mr-1" />
                    Calcular
                  </Button>
                </div>
              </>
            )}

            {/* Guardar proyecto */}
            <div className="mt-4 pt-4 border-t border-border">
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="Nombre del proyecto"
                  className="flex-1 px-3 py-1.5 text-sm bg-background border border-border rounded-lg focus:outline-none focus:border-primary"
                />
                <Button onClick={saveProject} size="sm" variant="outline" className="rounded-full">
                  <Save className="w-3 h-3 mr-1" />
                  Guardar
                </Button>
                <Button
                  onClick={() => setShowProjects(!showProjects)}
                  size="sm"
                  variant="ghost"
                  className="rounded-full"
                >
                  <FolderOpen className="w-3 h-3 mr-1" />
                  ({savedProjects.length})
                </Button>
              </div>

              {showProjects && savedProjects.length > 0 && (
                <div className="mt-2 max-h-40 overflow-y-auto space-y-1">
                  {savedProjects.map((proj) => (
                    <div
                      key={proj.id}
                      className="flex items-center justify-between p-2 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <button
                        onClick={() => loadProject(proj)}
                        className="flex-1 text-left text-xs"
                      >
                        <p className="font-medium">{proj.name}</p>
                        <p className="text-muted-foreground text-[10px]">
                          {proj.tab} · {new Date(proj.date).toLocaleDateString("es-PE")}
                        </p>
                      </button>
                      <button
                        onClick={() => deleteProject(proj.id)}
                        className="p-1 text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Resultado */}
          <div className="rounded-3xl border border-border bg-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                Resultado
              </h3>
              {result && (
                <div className="flex gap-1">
                  <button
                    onClick={copyResult}
                    className="text-xs px-2.5 py-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary/20 flex items-center gap-1"
                  >
                    <Copy className="w-3 h-3" />
                    Copiar
                  </button>
                  <button
                    onClick={printResult}
                    className="text-xs px-2.5 py-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary/20 flex items-center gap-1"
                  >
                    <Printer className="w-3 h-3" />
                    PDF
                  </button>
                </div>
              )}
            </div>

            {!result ? (
              <div className="text-center py-12 text-muted-foreground">
                <Scissors className="w-12 h-12 mx-auto mb-3 opacity-40" />
                <p className="text-sm">Agrega piezas y presiona "Calcular"</p>
                <p className="text-xs mt-1">El algoritmo optimizará los cortes</p>
              </div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {/* Comparación con/sin rotación */}
                {comparison && (
                  <div className="mb-4 p-3 rounded-xl bg-blue-50 border border-blue-200">
                    <p className="text-xs font-semibold text-blue-800 mb-2 flex items-center gap-1">
                      <RefreshCw className="w-3 h-3" />
                      Comparación con/sin rotación:
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2 rounded bg-white/50">
                        <p className="font-bold text-green-700">Con rotación:</p>
                        <p>{comparison.withRotation.sheetsUsed} planchas · {comparison.withRotation.wastePercent.toFixed(1)}% chatarra</p>
                      </div>
                      <div className="p-2 rounded bg-white/50">
                        <p className="font-bold text-orange-700">Sin rotación:</p>
                        <p>{comparison.withoutRotation.sheetsUsed} planchas · {comparison.withoutRotation.wastePercent.toFixed(1)}% chatarra</p>
                      </div>
                    </div>
                    <p className="text-xs mt-2 text-blue-700">
                      💡 {comparison.recommendation === "with"
                        ? `Conviene CON rotación: ahorras ${comparison.improvement.toFixed(1)}% chatarra`
                        : comparison.recommendation === "without"
                        ? `Conviene SIN rotación: ahorras ${comparison.improvement.toFixed(1)}% chatarra`
                        : "Ambas opciones dan el mismo resultado"}
                    </p>
                  </div>
                )}

                {/* Métricas */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <Metric
                    label={result.type === "vidrio" ? "Planchas usadas" : "Barras usadas"}
                    value={result.type === "vidrio" ? result.sheetsUsed : result.barsUsed}
                  />
                  <Metric
                    label="Piezas colocadas"
                    value={`${result.placedPieces}/${result.totalPieces}`}
                  />
                  <Metric
                    label="Aprovechamiento"
                    value={`${(100 - result.wastePercent).toFixed(1)}%`}
                    highlight
                  />
                  <Metric
                    label="Chatarra"
                    value={`${result.wastePercent.toFixed(1)}%`}
                  />
                </div>

                {/* Costo y peso (solo vidrio) */}
                {result.type === "vidrio" && (
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="rounded-xl p-3 bg-amber-50 border border-amber-200">
                      <p className="text-[10px] uppercase tracking-wider text-amber-700 flex items-center gap-1">
                        <Weight className="w-3 h-3" /> Peso estimado
                      </p>
                      <p className="font-bold text-amber-700">
                        {calculateGlassWeight(result.usedArea, Number(glassThickness)).toFixed(1)} kg
                      </p>
                      <p className="text-[10px] text-amber-600">vidrio {glassThickness}mm</p>
                    </div>
                    <div className="rounded-xl p-3 bg-green-50 border border-green-200">
                      <p className="text-[10px] uppercase tracking-wider text-green-700 flex items-center gap-1">
                        <DollarSign className="w-3 h-3" /> Costo estimado
                      </p>
                      <p className="font-bold text-green-700">
                        S/ {calculateGlassCost(result.usedArea, Number(pricePerM2)).toFixed(2)}
                      </p>
                      <p className="text-[10px] text-green-600">a S/ {pricePerM2}/m²</p>
                    </div>
                  </div>
                )}

                {/* Resumen por tipo (si agrupó) */}
                {result.grouped && result.byType && (
                  <div className="mb-4 p-3 rounded-xl bg-muted/50">
                    <p className="text-xs font-semibold mb-2">📊 Resumen por tipo de vidrio:</p>
                    <div className="space-y-1">
                      {result.byType.map((bt: any) => (
                        <div key={bt.type} className="flex justify-between text-xs">
                          <span className="font-medium">{bt.type}:</span>
                          <span className="text-muted-foreground">
                            {bt.result.sheetsUsed} plancha(s) · {bt.result.placedPieces}/{bt.result.totalPieces} piezas · {bt.result.wastePercent.toFixed(1)}% chatarra
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Detalle por plancha/barra */}
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {(result.type === "vidrio" ? result.sheets : result.bars).map((item: any, i: number) => (
                    <div key={i} className={cn(
                      "rounded-xl border p-3",
                      item.sheetType === "remnant" ? "border-amber-300 bg-amber-50/30" : "border-border"
                    )}>
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-semibold text-sm flex items-center gap-1">
                          {result.type === "vidrio" ? "Plancha" : "Barra"} {i + 1}
                          {item.sheetType === "remnant" && (
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-200 text-amber-800 font-bold">
                              SOBRA
                            </span>
                          )}
                        </p>
                        <span className="text-xs text-muted-foreground">
                          {result.type === "vidrio"
                            ? `${item.pieces.length} piezas`
                            : `${item.cuts.length} cortes`}
                        </span>
                      </div>

                      {result.type === "vidrio" ? (
                        <SheetVisualization sheet={item} />
                      ) : (
                        <BarVisualization bar={item} />
                      )}

                      <div className="mt-2 space-y-1">
                        {(result.type === "vidrio" ? item.pieces : item.cuts).map((p: any, j: number) => (
                          <div key={j} className="text-xs text-muted-foreground flex justify-between">
                            <span>
                              {result.type === "vidrio"
                                ? `${p.label}: ${p.width}×${p.height} cm${p.rotated ? " [rot]" : ""}`
                                : `${p.length} cm${p.label ? ` (${p.label})` : ""}`}
                            </span>
                            <span className="text-[10px]">
                              {result.type === "vidrio" ? `(${p.x.toFixed(0)},${p.y.toFixed(0)})` : ""}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-2 pt-2 border-t border-border text-xs flex justify-between">
                        <span className="text-muted-foreground">
                          {result.type === "vidrio"
                            ? `Chatarra: ${item.waste.toFixed(0)} cm²`
                            : `Chatarra: ${item.waste.toFixed(0)} cm`}
                        </span>
                        {result.type === "vidrio" && (
                          <span className="text-[10px] text-muted-foreground">
                            {item.width}×{item.height} cm
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Advertencia */}
                {result.placedPieces < result.totalPieces && (
                  <div className="mt-4 p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-800">
                      {result.totalPieces - result.placedPieces} pieza(s) no cupieron en las planchas disponibles.
                      Considera reducir medidas, habilitar más tamaños de plancha o agregar sobrantes.
                    </p>
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Metric({ label, value, highlight }: { label: string; value: string | number; highlight?: boolean }) {
  return (
    <div className={cn(
      "rounded-xl p-3 border",
      highlight ? "bg-primary/5 border-primary/20" : "bg-muted/30 border-border"
    )}>
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className={cn("font-bold text-lg", highlight && "text-primary")}>{value}</p>
    </div>
  );
}

function SheetVisualization({ sheet }: { sheet: any }) {
  const ratio = sheet.height / sheet.width;
  const isVertical = sheet.height > sheet.width;
  return (
    <div
      className={cn(
        "relative w-full bg-primary/5 border border-primary/20 rounded-lg overflow-hidden mx-auto",
        isVertical ? "max-h-48" : "max-h-32"
      )}
      style={{ aspectRatio: `${sheet.width} / ${sheet.height}` }}
    >
      <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
        <defs>
          <pattern id={`grid-${sheet.id}`} x="0" y="0" width="10%" height="10%" patternUnits="userSpaceOnUse">
            <path d="M 0 0 L 10% 0 M 0 0 L 0 10%" fill="none" stroke="rgba(6,78,59,0.1)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${sheet.id})`} />
      </svg>
      {sheet.pieces.map((p: any, i: number) => {
        const xPct = (p.x / sheet.width) * 100;
        const yPct = (p.y / sheet.height) * 100;
        const wPct = (p.width / sheet.width) * 100;
        const hPct = (p.height / sheet.height) * 100;
        const colors = ["bg-primary/60", "bg-accent/60", "bg-emerald-500/60", "bg-amber-500/60", "bg-blue-500/60"];
        return (
          <div
            key={i}
            className={cn("absolute border border-white/40 flex items-center justify-center text-[8px] text-white font-bold", colors[i % colors.length])}
            style={{
              left: `${xPct}%`,
              top: `${yPct}%`,
              width: `${wPct}%`,
              height: `${hPct}%`,
            }}
          >
            {i + 1}
          </div>
        );
      })}
    </div>
  );
}

function BarVisualization({ bar }: { bar: any }) {
  const totalUsed = bar.cuts.reduce((s: number, c: any) => s + c.length, 0);
  const colors = ["bg-primary", "bg-accent", "bg-emerald-500", "bg-amber-500", "bg-blue-500"];
  return (
    <div className="flex h-6 rounded overflow-hidden border border-border">
      {bar.cuts.map((c: any, i: number) => (
        <div
          key={i}
          className={cn("flex items-center justify-center text-[9px] text-white font-bold", colors[i % colors.length])}
          style={{ width: `${(c.length / bar.totalLength) * 100}%` }}
        >
          {c.length}
        </div>
      ))}
      <div
        className="bg-muted flex items-center justify-center text-[9px] text-muted-foreground"
        style={{ width: `${((bar.totalLength - totalUsed) / bar.totalLength) * 100}%` }}
      >
        {bar.waste > 5 ? `${bar.waste.toFixed(0)}` : ""}
      </div>
    </div>
  );
}
