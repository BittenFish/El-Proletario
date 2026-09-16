"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import {
  Package,
  Search,
  CheckCircle2,
  XCircle,
  PackageX,
  Plus,
  Pencil,
  X,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const INVENTORY_KEY = "el_proletario_inventory";

export interface InventoryItem {
  id: string;
  name: string;
  category: "vidrios" | "aluminios" | "herrajes" | "accesorios" | "acrilicos";
  inStock: boolean;
  notes?: string;
}

const DEFAULT_INVENTORY: InventoryItem[] = [
  // Vidrios
  { id: "v1", name: "Vidrio incoloro 3mm (semidoble)", category: "vidrios", inStock: true },
  { id: "v2", name: "Vidrio incoloro 4mm (doble)", category: "vidrios", inStock: true },
  { id: "v3", name: "Vidrio incoloro 5.5mm (triple)", category: "vidrios", inStock: true },
  { id: "v4", name: "Vidrio incoloro 6mm (triple)", category: "vidrios", inStock: true },
  { id: "v5", name: "Vidrio incoloro 8mm", category: "vidrios", inStock: true },
  { id: "v6", name: "Vidrio catedral incoloro 3mm", category: "vidrios", inStock: true },
  { id: "v7", name: "Vidrio catedral color 3mm", category: "vidrios", inStock: true },
  { id: "v8", name: "Vidrio bronce 4mm", category: "vidrios", inStock: true },
  { id: "v9", name: "Vidrio bronce 5.5mm", category: "vidrios", inStock: true },
  { id: "v10", name: "Vidrio bronce 6mm", category: "vidrios", inStock: true },
  { id: "v11", name: "Vidrio reflejante 4mm", category: "vidrios", inStock: true },
  { id: "v12", name: "Vidrio reflejante 5.5mm", category: "vidrios", inStock: true },
  { id: "v13", name: "Vidrio reflejante 6mm", category: "vidrios", inStock: true },
  { id: "v14", name: "Vidrio ácido 4mm", category: "vidrios", inStock: true },
  { id: "v15", name: "Vidrio ácido 6mm", category: "vidrios", inStock: true },
  { id: "v16", name: "Vidrio templado 8mm", category: "vidrios", inStock: true },

  // Aluminios
  { id: "a1", name: "Aluminio Sistema Directo", category: "aluminios", inStock: true },
  { id: "a2", name: "Aluminio Estructura", category: "aluminios", inStock: true },
  { id: "a3", name: "Perfil Serie 20 - Negro", category: "aluminios", inStock: true },
  { id: "a4", name: "Perfil Serie 20 - Gris", category: "aluminios", inStock: true },
  { id: "a5", name: "Perfil Serie 20 - Natural", category: "aluminios", inStock: true },
  { id: "a6", name: "Perfil Serie 20 - Maderado", category: "aluminios", inStock: true },
  { id: "a7", name: "Perfil Serie 20 - Madera Tacto", category: "aluminios", inStock: true },
  { id: "a8", name: "Perfil Serie 25 - Negro", category: "aluminios", inStock: true },
  { id: "a9", name: "Perfil Serie 25 - Gris", category: "aluminios", inStock: true },
  { id: "a10", name: "Perfil Serie 25 - Natural", category: "aluminios", inStock: true },
  { id: "a11", name: "Perfil Serie 25 - Maderado", category: "aluminios", inStock: true },
  { id: "a12", name: "Perfil Serie 25 - Madera Tacto", category: "aluminios", inStock: true },
  { id: "a13", name: "Perfil Serie 80 - Negro", category: "aluminios", inStock: true },
  { id: "a14", name: "Perfil Serie 80 - Natural", category: "aluminios", inStock: true },
  { id: "a15", name: "Cuadro 1/2\"", category: "aluminios", inStock: true },
  { id: "a16", name: "Cuadro 3/4\"", category: "aluminios", inStock: true },
  { id: "a17", name: "Cuadro 1\"", category: "aluminios", inStock: true },

  // Herrajes
  { id: "h1", name: "Bisagras cromadas 4\"", category: "herrajes", inStock: true },
  { id: "h2", name: "Manijas universales", category: "herrajes", inStock: true },
  { id: "h3", name: "Cerraduras magnéticas", category: "herrajes", inStock: true },
  { id: "h4", name: "Rieles corredizos 1.8m", category: "herrajes", inStock: true },
  { id: "h5", name: "Rodamientos nylon", category: "herrajes", inStock: true },
  { id: "h6", name: "Tiradores inox premium", category: "herrajes", inStock: true },
  { id: "h7", name: "Herrajes inox 316", category: "herrajes", inStock: true },

  // Acrílicos
  { id: "ac1", name: "Acrílico transparente 3mm", category: "acrilicos", inStock: true },
  { id: "ac2", name: "Acrílico transparente 5mm", category: "acrilicos", inStock: true },
  { id: "ac3", name: "Policarbonato", category: "acrilicos", inStock: true },
  { id: "ac4", name: "Pizarras acrílicas", category: "acrilicos", inStock: true },

  // Accesorios
  { id: "acc1", name: "Gomas para ventana", category: "accesorios", inStock: true },
  { id: "acc2", name: "Felpas para corrediza", category: "accesorios", inStock: true },
  { id: "acc3", name: "Silicona transparente", category: "accesorios", inStock: true },
  { id: "acc4", name: "Tornillos autorroscantes", category: "accesorios", inStock: true },
];

const CATEGORIES = [
  { value: "todos", label: "Todos" },
  { value: "vidrios", label: "Vidrios" },
  { value: "aluminios", label: "Aluminios" },
  { value: "herrajes", label: "Herrajes" },
  { value: "acrilicos", label: "Acrílicos" },
  { value: "accesorios", label: "Accesorios" },
];

export function Inventario() {
  const [items, setItems] = useState<InventoryItem[]>(() => {
    if (typeof window === "undefined") return DEFAULT_INVENTORY;
    try {
      const saved = localStorage.getItem(INVENTORY_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_INVENTORY;
    } catch {
      return DEFAULT_INVENTORY;
    }
  });
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("todos");
  const [editMode, setEditMode] = useState(false);

  const saveItems = (newItems: InventoryItem[]) => {
    setItems(newItems);
    if (typeof window !== "undefined") {
      localStorage.setItem(INVENTORY_KEY, JSON.stringify(newItems));
    }
  };

  const toggleStock = (id: string) => {
    const newItems = items.map((item) =>
      item.id === id ? { ...item, inStock: !item.inStock } : item
    );
    saveItems(newItems);
  };

  const addItem = () => {
    const newItem: InventoryItem = {
      id: `custom-${Date.now()}`,
      name: "Nuevo producto",
      category: "accesorios",
      inStock: true,
    };
    saveItems([...items, newItem]);
  };

  const removeItem = (id: string) => {
    saveItems(items.filter((item) => item.id !== id));
  };

  const updateItem = (id: string, field: keyof InventoryItem, value: string) => {
    const newItems = items.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    );
    saveItems(newItems);
  };

  const filtered = items.filter((item) => {
    const matchSearch = !search || item.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "todos" || item.category === category;
    return matchSearch && matchCategory;
  });

  const inStockCount = items.filter((i) => i.inStock).length;
  const outOfStockCount = items.length - inStockCount;

  return (
    <section id="inventario" className="py-20 lg:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            <Package className="w-4 h-4" />
            Inventario (interno)
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Catálogo de <span className="text-gradient-teal">productos</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Lista de productos que manejamos. Marcamos si tenemos disponible o no.
            El cliente solo ve "disponible" o "consultar".
          </p>
        </Reveal>

        {/* Stats */}
        <Reveal delay={0.1}>
          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto mb-8">
            <div className="rounded-2xl border border-border bg-card p-4 text-center">
              <Package className="w-6 h-6 mx-auto mb-1 text-primary" />
              <p className="text-2xl font-bold">{items.length}</p>
              <p className="text-xs text-muted-foreground">Total productos</p>
            </div>
            <div className="rounded-2xl border border-green-200 bg-green-50 p-4 text-center">
              <CheckCircle2 className="w-6 h-6 mx-auto mb-1 text-green-600" />
              <p className="text-2xl font-bold text-green-600">{inStockCount}</p>
              <p className="text-xs text-muted-foreground">Disponibles</p>
            </div>
            <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-center">
              <PackageX className="w-6 h-6 mx-auto mb-1 text-red-600" />
              <p className="text-2xl font-bold text-red-600">{outOfStockCount}</p>
              <p className="text-xs text-muted-foreground">Agotados</p>
            </div>
          </div>
        </Reveal>

        {/* Controls */}
        <div className="max-w-4xl mx-auto mb-6">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Buscar producto..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 rounded-full h-10"
              />
            </div>
            <Button
              onClick={() => setEditMode(!editMode)}
              variant={editMode ? "default" : "outline"}
              className="rounded-full"
              size="sm"
            >
              <Pencil className="w-4 h-4 mr-1" />
              {editMode ? "Listo" : "Editar"}
            </Button>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setCategory(cat.value)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-sm font-medium transition-all",
                  category === cat.value
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border hover:border-primary/40"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Lista */}
        <div className="max-w-4xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((item) => (
            <motion.div
              key={item.id}
              layout
              className={cn(
                "rounded-xl border-2 p-3 transition-colors",
                item.inStock
                  ? "border-green-200 bg-green-50/30"
                  : "border-red-200 bg-red-50/30"
              )}
            >
              {editMode ? (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => updateItem(item.id, "name", e.target.value)}
                    className="w-full px-2 py-1 text-sm border border-border rounded bg-background"
                  />
                  <select
                    value={item.category}
                    onChange={(e) => updateItem(item.id, "category", e.target.value)}
                    className="w-full px-2 py-1 text-xs border border-border rounded bg-background"
                  >
                    {CATEGORIES.filter((c) => c.value !== "todos").map((c) => (
                      <option key={c.value} value={c.value}>{c.label}</option>
                    ))}
                  </select>
                  <div className="flex gap-1">
                    <Button
                      onClick={() => toggleStock(item.id)}
                      size="sm"
                      variant="outline"
                      className="rounded-full flex-1 text-xs h-7"
                    >
                      {item.inStock ? "✓ Disponible" : "✗ Agotado"}
                    </Button>
                    <Button
                      onClick={() => removeItem(item.id)}
                      size="sm"
                      variant="ghost"
                      className="text-destructive h-7 px-2"
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <p className="text-sm font-medium leading-tight">{item.name}</p>
                    <p className="text-[10px] text-muted-foreground uppercase mt-1">
                      {item.category}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    {item.inStock ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {editMode && (
          <div className="text-center mt-6">
            <Button onClick={addItem} variant="outline" className="rounded-full">
              <Plus className="w-4 h-4 mr-1" />
              Agregar producto
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
