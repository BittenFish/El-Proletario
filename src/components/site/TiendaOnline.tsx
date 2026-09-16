"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "./Reveal";
import { Button } from "@/components/ui/button";
import { BUSINESS } from "@/lib/business";
import { notifyBusiness } from "@/lib/notifications";
import {
  ShoppingCart,
  X,
  Plus,
  Minus,
  Trash2,
  Send,
  Package,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Product {
  id: string;
  name: string;
  category: "herrajes" | "perfiles" | "vidrios" | "accesorios";
  desc: string;
  icon: string;
  unit: string;
}

const PRODUCTS: Product[] = [
  // Herrajes
  { id: "h1", name: "Bisagra cromada 4\"", category: "herrajes", desc: "Bisagra de acero cromado de 4 pulgadas para puertas", icon: "🔩", unit: "unidad" },
  { id: "h2", name: "Manija universal aluminio", category: "herrajes", desc: "Manija para ventanas corredizas, color a elección", icon: "🚪", unit: "unidad" },
  { id: "h3", name: "Cerradura magnética", category: "herrajes", desc: "Cerradura magnética para puertas de cristal", icon: "🔒", unit: "unidad" },
  { id: "h4", name: "Riel corredizo 1.8m", category: "herrajes", desc: "Riel de aluminio para ventanas corredizas Serie 25", icon: "🛤️", unit: "barra" },
  { id: "h5", name: "Rodamiento nylon (par)", category: "herrajes", desc: "Par de rodamientos de nylon para ventanas", icon: "⚙️", unit: "par" },
  { id: "h6", name: "Tirador inox premium", category: "herrajes", desc: "Tirador de acero inoxidable pulido", icon: "✋", unit: "unidad" },

  // Perfiles
  { id: "p1", name: "Perfil Serie 20 - 6m", category: "perfiles", desc: "Perfil de aluminio Serie 20, 6 metros, varios colores", icon: "📏", unit: "barra" },
  { id: "p2", name: "Perfil Serie 25 - 6m", category: "perfiles", desc: "Perfil reforzado Serie 25, 6 metros", icon: "📐", unit: "barra" },
  { id: "p3", name: "Perfil Serie 80 - 6m", category: "perfiles", desc: "Perfil pesado Serie 80 para ventanales, 6 metros", icon: "📊", unit: "barra" },
  { id: "p4", name: "Cuadro 1/2\" - 3m", category: "perfiles", desc: "Marco cuadrado de media pulgada, 3 metros", icon: "⬜", unit: "barra" },
  { id: "p5", name: "Cuadro 3/4\" - 3m", category: "perfiles", desc: "Marco cuadrado de 3/4 pulgada, 3 metros", icon: "◻️", unit: "barra" },
  { id: "p6", name: "Cuadro 1\" - 3m", category: "perfiles", desc: "Marco cuadrado de 1 pulgada, 3 metros", icon: "🔲", unit: "barra" },

  // Vidrios
  { id: "v1", name: "Vidrio incoloro 3mm (semidoble)", category: "vidrios", desc: "Vidrio transparente 3mm, venta por m²", icon: "🪟", unit: "m²" },
  { id: "v2", name: "Vidrio incoloro 4mm (doble)", category: "vidrios", desc: "Vidrio transparente 4mm, venta por m²", icon: "🪟", unit: "m²" },
  { id: "v3", name: "Vidrio incoloro 6mm (triple)", category: "vidrios", desc: "Vidrio transparente 6mm, venta por m²", icon: "🪟", unit: "m²" },
  { id: "v4", name: "Vidrio catedral 3mm", category: "vidrios", desc: "Vidrio catedral texturizado 3mm, venta por m²", icon: "🎨", unit: "m²" },
  { id: "v5", name: "Vidrio reflejante 6mm", category: "vidrios", desc: "Vidrio reflejante triple 6mm, venta por m²", icon: "🌞", unit: "m²" },

  // Accesorios
  { id: "a1", name: "Goma para ventana (metro)", category: "accesorios", desc: "Goma de sello para ventanas, venta por metro", icon: "⭕", unit: "metro" },
  { id: "a2", name: "Felpa para corrediza (metro)", category: "accesorios", desc: "Felpa para rieles de ventanas corredizas", icon: "🟫", unit: "metro" },
  { id: "a3", name: "Silicona transparente", category: "accesorios", desc: "Silicona selladora transparente para vidrios", icon: "🧴", unit: "tubo" },
  { id: "a4", name: "Tornillos autorroscantes (50u)", category: "accesorios", desc: "Pack de 50 tornillos para aluminio", icon: "🔩", unit: "pack" },
  { id: "a5", name: "Pizarra acrílica 60x40", category: "accesorios", desc: "Pizarra acrílica blanca 60x40cm para pared", icon: "📋", unit: "unidad" },
  { id: "a6", name: "Espejo 60x90 con marco", category: "accesorios", desc: "Espejo con marco de aluminio 60x90cm", icon: "🪞", unit: "unidad" },
];

const CATEGORIES = [
  { value: "todos", label: "Todos" },
  { value: "herrajes", label: "Herrajes" },
  { value: "perfiles", label: "Perfiles" },
  { value: "vidrios", label: "Vidrios" },
  { value: "accesorios", label: "Accesorios" },
];

interface CartItem {
  product: Product;
  quantity: number;
}

const CART_KEY = "el_proletario_cart";

export function TiendaOnline() {
  const [active, setActive] = useState<string>("todos");
  // Lazy initial state to avoid setState in effect
  const [cart, setCart] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    }
  }, [cart]);

  const filtered = active === "todos" ? PRODUCTS : PRODUCTS.filter((p) => p.category === active);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.product.id === id ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== id));
  };

  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);

  const sendOrder = () => {
    if (cart.length === 0) return;
    setSending(true);

    const itemsList = cart
      .map((i) => `${i.product.name} - ${i.quantity} ${i.product.unit}`)
      .join("; ");

    notifyBusiness({
      type: "pedido",
      title: "Nuevo Pedido - Tienda Online El Proletario",
      fields: [
        { label: "Items", value: itemsList },
        { label: "Total de items", value: String(totalItems) },
        { label: "Detalle", value: cart.map((i) => `• ${i.product.name} (${i.quantity} ${i.product.unit})`).join("\n") },
      ],
    });

    setTimeout(() => {
      setSending(false);
      setOrderSent(true);
      setCart([]);
    }, 800);
  };

  const [sending, setSending] = useState(false);
  const [orderSent, setOrderSent] = useState(false);

  return (
    <section id="tienda" className="py-20 lg:py-28 bg-muted/30 relative">
      <div className="container mx-auto px-4">
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            <Package className="w-4 h-4" />
            Tienda online
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Compra <span className="text-gradient-teal">accesorios</span> y materiales
          </h2>
          <p className="text-muted-foreground text-lg">
            Venta al por mayor y menor de herrajes, perfiles, vidrios y accesorios.
            Arma tu pedido y envíalo por WhatsApp para confirmar disponibilidad y precios.
          </p>
        </Reveal>

        {/* Cart button (floating within section) */}
        {totalItems > 0 && (
          <button
            onClick={() => setCartOpen(true)}
            className="fixed bottom-20 lg:bottom-5 right-5 z-30 flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground shadow-xl hover:bg-primary/90 transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="font-semibold">{totalItems}</span>
            <span className="text-sm hidden sm:inline">Ver pedido</span>
          </button>
        )}

        {/* Filters */}
        <Reveal delay={0.1} className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActive(cat.value)}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm font-medium transition-all",
                active === cat.value
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-card border border-border hover:border-primary/40 hover:text-primary"
              )}
            >
              {cat.label}
            </button>
          ))}
        </Reveal>

        {/* Products grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl border border-border bg-card p-4 hover:shadow-md transition-shadow"
            >
              <div className="text-4xl mb-3">{product.icon}</div>
              <p className="font-bold text-sm mb-1 line-clamp-2">{product.name}</p>
              <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{product.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Por {product.unit}</span>
                <Button
                  size="sm"
                  onClick={() => addToCart(product)}
                  className="rounded-full h-8 px-3 text-xs"
                >
                  <Plus className="w-3 h-3 mr-1" />
                  Agregar
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info note */}
        <Reveal delay={0.2} className="mt-10 text-center">
          <p className="text-sm text-muted-foreground max-w-xl mx-auto">
            💡 Los precios se confirman según cantidad y disponibilidad. Para compras al por mayor
            (constructores, contratistas), solicita cotización especial por WhatsApp.
          </p>
        </Reveal>
      </div>

      {/* Cart modal */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setCartOpen(false)}
          >
            <motion.div
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="bg-card w-full max-w-lg max-h-[85vh] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-border">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-primary" />
                  Tu pedido ({totalItems})
                </h3>
                <button
                  onClick={() => setCartOpen(false)}
                  className="p-2 rounded-lg hover:bg-muted"
                  aria-label="Cerrar"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto p-5 space-y-3">
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <Package className="w-12 h-12 mx-auto text-muted-foreground/40 mb-3" />
                    <p className="text-muted-foreground">Tu pedido está vacío</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Agrega productos para enviar tu pedido
                    </p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center gap-3 p-3 rounded-xl border border-border"
                    >
                      <div className="text-2xl">{item.product.icon}</div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm line-clamp-1">{item.product.name}</p>
                        <p className="text-xs text-muted-foreground">Por {item.product.unit}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.product.id, -1)}
                          className="w-7 h-7 rounded-full bg-muted hover:bg-muted/70 flex items-center justify-center"
                          aria-label="Restar"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-semibold w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, 1)}
                          className="w-7 h-7 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 flex items-center justify-center"
                          aria-label="Sumar"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="p-1.5 text-muted-foreground hover:text-destructive"
                        aria-label="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              {cart.length > 0 && (
                <div className="p-5 border-t border-border space-y-3">
                  {orderSent ? (
                    <div className="text-center py-6">
                      <CheckCircle2 className="w-12 h-12 mx-auto text-green-600 mb-3" />
                      <p className="font-bold text-lg">¡Pedido enviado!</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Nosotros te contactaremos pronto para confirmar disponibilidad.
                      </p>
                      <Button
                        onClick={() => {
                          setOrderSent(false);
                          setCartOpen(false);
                        }}
                        variant="outline"
                        className="mt-4 rounded-full"
                      >
                        Cerrar
                      </Button>
                    </div>
                  ) : (
                    <>
                      <Button
                        onClick={sendOrder}
                        disabled={sending}
                        size="lg"
                        className="w-full rounded-full bg-green-600 hover:bg-green-700"
                      >
                        {sending ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Enviando...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4 mr-2" />
                            Enviar pedido
                          </>
                        )}
                      </Button>
                      <button
                        onClick={() => setCart([])}
                        className="w-full text-sm text-muted-foreground hover:text-destructive"
                      >
                        Vaciar pedido
                      </button>
                    </>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
