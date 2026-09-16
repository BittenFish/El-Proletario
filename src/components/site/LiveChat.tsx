"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Phone, User } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { sendWhatsAppMessage, notifyBusiness } from "@/lib/notifications";

interface Message {
  id: number;
  sender: "bot" | "user";
  text: string;
  timestamp: Date;
}

const BOT_INTRO = "¡Hola! 👋 Soy el asistente virtual de Vidrios y Aluminios El Proletario. ¿En qué podemos ayudarte hoy?";

const QUICK_REPLIES = [
  "Quiero cotizar una mampara",
  "Necesito ventanas de aluminio",
  "¿Qué zonas cubren?",
  "Quiero hablar con un asesor humano",
];

export function LiveChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      sender: "bot",
      text: BOT_INTRO,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [connectedToAgent, setConnectedToAgent] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [open, messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      sender: "user",
      text: input.trim(),
      timestamp: new Date(),
    };
    setMessages((m) => [...m, userMsg]);
    const userText = input.trim();
    setInput("");

    // Si el usuario pide agente humano o si ya está conectado
    if (
      userText.toLowerCase().includes("humano") ||
      userText.toLowerCase().includes("asesor") ||
      userText.toLowerCase().includes("persona") ||
      userText.toLowerCase().includes("agente") ||
      connectedToAgent
    ) {
      setConnectedToAgent(true);
      // Notificar al negocio
      notifyBusiness({
        type: "chat",
        title: "Chat en Vivo - Cliente solicita atención",
        fields: [
          { label: "Mensaje", value: userText },
          { label: "Hora", value: new Date().toLocaleString("es-PE") },
        ],
      });

      setTimeout(() => {
        const botMsg: Message = {
          id: Date.now() + 1,
          sender: "bot",
          text: "¡Gracias! 💬 Estoy conectándote con un asesor humano. Te atenderemos por WhatsApp para una respuesta inmediata. Abriendo WhatsApp...",
          timestamp: new Date(),
        };
        setMessages((m) => [...m, botMsg]);
      }, 800);

      setTimeout(() => {
        // Abrir WhatsApp con el mensaje del cliente
        const msg = `💬 *CHAT EN VIVO - El Proletario*

Hola, estuve chateando en su web y quiero hablar con un asesor humano.

Mi último mensaje fue:
"${userText}"

¿Pueden ayudarme?`;
        sendWhatsAppMessage(msg);
      }, 2000);
      return;
    }

    // Respuestas automáticas del bot
    const botReply = getBotReply(userText);
    setTimeout(() => {
      const botMsg: Message = {
        id: Date.now() + 1,
        sender: "bot",
        text: botReply,
        timestamp: new Date(),
      };
      setMessages((m) => [...m, botMsg]);
    }, 1000);
  };

  const handleQuickReply = (reply: string) => {
    setInput(reply);
    setTimeout(handleSend, 100);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-24 lg:bottom-5 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-sm bg-card rounded-2xl shadow-2xl border border-border overflow-hidden flex flex-col"
            style={{ height: "min(560px, calc(100vh - 8rem))" }}
          >
            {/* Header */}
            <div className="bg-primary text-primary-foreground p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-400 border-2 border-primary" />
                </div>
                <div>
                  <p className="font-bold text-sm">El Proletario</p>
                  <p className="text-xs opacity-90 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    {connectedToAgent ? "Conectando con asesor..." : "En línea ahora"}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Cerrar chat"
                className="text-white/80 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-muted/30">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
                      msg.sender === "user"
                        ? "bg-primary text-primary-foreground rounded-br-sm"
                        : "bg-card border border-border rounded-bl-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick replies */}
            {messages.length <= 1 && (
              <div className="px-4 pb-2 flex flex-wrap gap-2">
                {QUICK_REPLIES.map((q) => (
                  <button
                    key={q}
                    onClick={() => handleQuickReply(q)}
                    className="text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-3 border-t border-border bg-card">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Escribe tu mensaje..."
                  className="flex-1 px-4 py-2.5 rounded-full bg-muted text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim()}
                  aria-label="Enviar mensaje"
                  className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center disabled:opacity-40 hover:bg-primary/90 transition-colors flex-shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center justify-between mt-2 px-1">
                <a
                  href={`tel:${BUSINESS.phoneRaw}`}
                  className="text-xs text-muted-foreground hover:text-primary flex items-center gap-1"
                >
                  <Phone className="w-3 h-3" />
                  Llamar
                </a>
                <button
                  onClick={() => handleQuickReply("Quiero hablar con un asesor humano")}
                  className="text-xs text-primary hover:underline flex items-center gap-1 font-medium"
                >
                  <User className="w-3 h-3" />
                  Hablar con humano
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Cerrar chat en vivo" : "Abrir chat en vivo"}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-20 lg:bottom-5 left-5 z-40 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-2xl flex items-center justify-center hover:bg-primary/90 transition-colors"
      >
        {open ? (
          <X className="w-6 h-6" />
        ) : (
          <>
            <MessageCircle className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center border-2 border-background">
              1
            </span>
            <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-30 -z-10" />
          </>
        )}
      </motion.button>
    </>
  );
}

function getBotReply(text: string): string {
  const lower = text.toLowerCase();

  if (lower.includes("hola") || lower.includes("buenas") || lower.includes("buenos")) {
    return "¡Hola! 👋 ¿En qué puedo ayudarte? Puedo ayudarte con cotizaciones, información de productos o conectar con un asesor humano.";
  }

  if (lower.includes("precio") || lower.includes("cuesta") || lower.includes("cotizar")) {
    return "Para darte un precio exacto, necesito que llenes el formulario de cotización (sección Contacto) o que me des los detalles: tipo de proyecto, medidas, vidrio, color. ¿Quieres que te conecte con un asesor?";
  }

  if (lower.includes("mampara") || lower.includes("ducha") || lower.includes("baño")) {
    return "Tenemos mamparas de vidrio templado 8mm con varios tipos: fija, corrediza, abatible y walk-in. Puedes diseñar la tuya con nuestro Configurador interactivo. ¿Quieres que te conecte con un asesor para cotizar?";
  }

  if (lower.includes("ventana") || lower.includes("ventanal")) {
    return "Instalamos ventanas con Sistema Directo, Estructura, Serie 20, 25 y 80. Para recomendarte la mejor opción necesito saber: tamaño, ubicación (interior/exterior) y presupuesto. ¿Te conecto con un asesor?";
  }

  if (lower.includes("zona") || lower.includes("cubren") || lower.includes("donde") || lower.includes("huaraz")) {
    return `Estamos en ${BUSINESS.address}. Cubrimos Huaraz, Carhuaz, Yungay, Caraz, Recuay y toda Áncash. Horario: ${BUSINESS.hours}.`;
  }

  if (lower.includes("horario") || lower.includes("atienden") || lower.includes("hora")) {
    return `Atendemos ${BUSINESS.hours}. Estamos en ${BUSINESS.address}.`;
  }

  if (lower.includes("telefono") || lower.includes("número") || lower.includes("whatsapp")) {
    return `Nuestro WhatsApp es ${BUSINESS.phoneDisplay}. ¿Quieres que te conecte con un asesor ahora mismo?`;
  }

  if (lower.includes("gracias")) {
    return "¡De nada! 😊 Si necesitas algo más, aquí estaré. ¿Te puedo ayudar con algo más?";
  }

  // Default
  return "Entiendo. Para una respuesta más precisa, puedo conectarte con un asesor humano que te atenderá por WhatsApp. ¿Quieres que lo haga? Solo di 'asesor' o 'humano'.";
}
