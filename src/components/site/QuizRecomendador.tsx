"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "./Reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BUSINESS } from "@/lib/business";
import { notifyBusiness } from "@/lib/notifications";
import { ArrowRight, ArrowLeft, RotateCcw, Send, Lightbulb, Sparkles, Loader2, CheckCircle2 } from "lucide-react";

type OptionValue = string;

interface Question {
  id: string;
  question: string;
  emoji: string;
  options: { value: OptionValue; label: string; desc?: string }[];
}

const QUESTIONS: Question[] = [
  {
    id: "ubicacion",
    question: "¿Dónde vas a instalar el vidrio?",
    emoji: "📍",
    options: [
      { value: "bano", label: "Baño", desc: "Mampara, división de ducha" },
      { value: "ventana", label: "Ventana exterior", desc: "Da a la calle o patio" },
      { value: "division", label: "División interior", desc: "Separar ambientes" },
      { value: "fachada", label: "Fachada o terraza", desc: "Exterior con sol directo" },
    ],
  },
  {
    id: "privacidad",
    question: "¿Qué nivel de privacidad necesitas?",
    emoji: "🔒",
    options: [
      { value: "alta", label: "Alta", desc: "No quiero que se vea nada" },
      { value: "media", label: "Media", desc: "Que se vea silueta pero no detalles" },
      { value: "baja", label: "Baja", desc: "Quiero transparencia total" },
    ],
  },
  {
    id: "luz",
    question: "¿Cuánta luz natural quieres que pase?",
    emoji: "☀️",
    options: [
      { value: "maxima", label: "Máxima", desc: "Quiero luz abundante" },
      { value: "media", label: "Media", desc: "Equilibrado" },
      { value: "control", label: "Control solar", desc: "Reducir calor y brillo" },
    ],
  },
  {
    id: "estilo",
    question: "¿Qué estilo prefieres?",
    emoji: "🎨",
    options: [
      { value: "minimalista", label: "Minimalista", desc: "Limpio, transparente, moderno" },
      { value: "clasico", label: "Clásico", desc: "Elegante, con detalles decorativos" },
      { value: "premium", label: "Premium", desc: "Lo mejor en calidad y diseño" },
      { value: "funcional", label: "Funcional", desc: "Práctico ante todo" },
    ],
  },
];

interface Recommendation {
  glass: string;
  reason: string;
  benefits: string[];
  bestFor: string;
  icon: string;
}

function getRecommendation(answers: Record<string, OptionValue>): Recommendation {
  const { ubicacion, privacidad, luz, estilo } = answers;

  // Lógica de recomendación
  if (privacidad === "alta" && (ubicacion === "bano" || ubicacion === "division")) {
    return {
      glass: "Vidrio Catedral",
      reason: "Perfecto para baños y divisiones donde necesitas privacidad total sin sacrificar luz natural.",
      benefits: ["Privacidad total", "Luz natural filtrada", "Decorativo", "Variedad de texturas"],
      bestFor: "Baños, divisiones interiores, puertas",
      icon: "🎨",
    };
  }

  if (luz === "control" || ubicacion === "fachada" || ubicacion === "ventana") {
    if (estilo === "premium") {
      return {
        glass: "Vidrio Reflejante Premium",
        reason: "Reduce calor y brillo en zonas con sol directo, ideal para el clima de altura de Huaraz.",
        benefits: ["Control solar avanzado", "Reduce calor", "Ahorro en calefacción", "Privacidad diurna"],
        bestFor: "Fachadas, ventanales, terrazas",
        icon: "☀️",
      };
    }
    return {
      glass: "Vidrio Reflejante",
      reason: "Excelente para ventanas exteriores y fachadas con sol directo en Huaraz.",
      benefits: ["Control solar", "Reduce brillo", "Privacidad diurna", "Disponible en varios tonos"],
      bestFor: "Ventanas exteriores, fachadas, oficinas",
      icon: "🌞",
    };
  }

  if (estilo === "minimalista" || (luz === "maxima" && privacidad === "baja")) {
    return {
      glass: "Vidrio Incoloro",
      reason: "La opción más transparente y versátil. Ideal cuando necesitas máxima visibilidad.",
      benefits: ["Máxima luminosidad", "Versátil", "Visibilidad total", "Disponible en todos los espesores"],
      bestFor: "Vitrinas, ventanas interiores, muebles",
      icon: "✨",
    };
  }

  if (estilo === "premium" && privacidad === "media") {
    return {
      glass: "Vidrio de Color (bronce o gris)",
      reason: "Combina estética con control solar. Da un toque elegante a tu proyecto.",
      benefits: ["Diseño elegante", "Control solar medio", "Privacidad media", "Variedad de tonos"],
      bestFor: "Puertas, fachadas, proyectos de diseño",
      icon: "🎭",
    };
  }

  // Default: Catedral
  return {
    glass: "Vidrio Catedral",
    reason: "Opción versátil que combina privacidad y luz natural, adecuada para la mayoría de proyectos.",
    benefits: ["Privacidad", "Luz filtrada", "Decorativo", "Económico"],
    bestFor: "Baños, divisiones, puertas interiores",
    icon: "🎨",
  };
}

export function QuizRecomendador() {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, OptionValue>>({});
  const [finished, setFinished] = useState(false);

  const totalQuestions = QUESTIONS.length;
  const isLastQuestion = currentQ === totalQuestions - 1;

  const handleAnswer = (value: OptionValue) => {
    const question = QUESTIONS[currentQ];
    const newAnswers = { ...answers, [question.id]: value };
    setAnswers(newAnswers);

    setTimeout(() => {
      if (isLastQuestion) {
        setFinished(true);
      } else {
        setCurrentQ((q) => q + 1);
      }
    }, 200);
  };

  const goBack = () => {
    if (currentQ > 0) {
      setCurrentQ((q) => q - 1);
    }
  };

  const reset = () => {
    setAnswers({});
    setCurrentQ(0);
    setFinished(false);
  };

  const recommendation = finished ? getRecommendation(answers) : null;

  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const sendToBusiness = () => {
    if (!recommendation) return;
    setSending(true);

    notifyBusiness({
      type: "quiz",
      title: "Quiz Recomendador - El Proletario",
      fields: [
        { label: "Vidrio recomendado", value: recommendation.glass },
        { label: "Razón", value: recommendation.reason },
        { label: "Ideal para", value: recommendation.bestFor },
        { label: "Beneficios", value: recommendation.benefits.join(", ") },
      ],
    });

    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 800);
  };

  return (
    <section id="quiz" className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-glass-radial opacity-50" />

      <div className="container mx-auto px-4 relative">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/15 text-accent-foreground text-sm font-semibold mb-4">
            <Lightbulb className="w-4 h-4" />
            Quiz recomendador
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            ¿No sabes qué vidrio <span className="text-gradient-teal">elegir</span>?
          </h2>
          <p className="text-muted-foreground text-lg">
            Responde 4 preguntas y te recomendamos el vidrio ideal para tu
            proyecto. Sin compromiso, al instante.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="max-w-2xl mx-auto">
            {!finished ? (
              <div className="glass-card rounded-3xl p-6 lg:p-10 shadow-xl">
                {/* Progress */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm font-medium text-muted-foreground">
                    Pregunta {currentQ + 1} de {totalQuestions}
                  </span>
                  <div className="flex gap-1.5">
                    {QUESTIONS.map((_, i) => (
                      <div
                        key={i}
                        className={cn(
                          "h-1.5 rounded-full transition-all",
                          i < currentQ
                            ? "w-6 bg-primary"
                            : i === currentQ
                            ? "w-8 bg-primary"
                            : "w-6 bg-border"
                        )}
                      />
                    ))}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentQ}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="text-center mb-6">
                      <div className="text-5xl mb-3">
                        {QUESTIONS[currentQ].emoji}
                      </div>
                      <h3 className="text-xl lg:text-2xl font-bold">
                        {QUESTIONS[currentQ].question}
                      </h3>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      {QUESTIONS[currentQ].options.map((opt) => {
                        const isSelected = answers[QUESTIONS[currentQ].id] === opt.value;
                        return (
                          <button
                            key={opt.value}
                            onClick={() => handleAnswer(opt.value)}
                            className={cn(
                              "rounded-xl border-2 p-4 text-left transition-all hover:scale-[1.02]",
                              isSelected
                                ? "border-primary bg-primary/5 shadow-md scale-[1.02]"
                                : "border-border hover:border-primary/40"
                            )}
                          >
                            <p className="font-bold mb-1">{opt.label}</p>
                            {opt.desc && (
                              <p className="text-xs text-muted-foreground">{opt.desc}</p>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {currentQ > 0 && (
                      <div className="mt-6 flex justify-center">
                        <Button
                          variant="ghost"
                          onClick={goBack}
                          className="rounded-full"
                        >
                          <ArrowLeft className="w-4 h-4 mr-2" />
                          Volver
                        </Button>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            ) : recommendation ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-3xl bg-gradient-to-br from-primary to-primary/85 text-primary-foreground p-8 lg:p-12 shadow-2xl text-center"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="w-20 h-20 mx-auto rounded-full bg-white/15 flex items-center justify-center mb-4"
                >
                  <Sparkles className="w-10 h-10" />
                </motion.div>

                <p className="text-sm uppercase tracking-wider opacity-80 mb-2">
                  Tu recomendación
                </p>
                <h3 className="text-3xl lg:text-4xl font-bold mb-2">
                  {recommendation.icon} {recommendation.glass}
                </h3>
                <p className="opacity-90 mb-6 max-w-md mx-auto">
                  {recommendation.reason}
                </p>

                <div className="rounded-2xl bg-white/10 backdrop-blur p-5 mb-6 max-w-md mx-auto">
                  <p className="text-xs uppercase tracking-wider opacity-80 mb-3">
                    Beneficios
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    {recommendation.benefits.map((b) => (
                      <div key={b} className="flex items-center gap-2 text-left">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {b}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-xs uppercase tracking-wider opacity-80 mb-1">
                    Ideal para
                  </p>
                  <p className="text-lg font-bold">{recommendation.bestFor}</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button
                    onClick={sendToBusiness}
                    disabled={sending}
                    className="rounded-full bg-white text-primary hover:bg-white/90 font-semibold"
                  >
                    {sending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Enviando...
                      </>
                    ) : sent ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        ¡Enviado!
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Solicitar cotización
                      </>
                    )}
                  </Button>
                  <Button
                    onClick={reset}
                    variant="outline"
                    className="rounded-full bg-transparent border-white text-white hover:bg-white/10 hover:text-white"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Hacer de nuevo
                  </Button>
                </div>
              </motion.div>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
