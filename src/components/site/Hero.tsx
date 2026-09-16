"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Phone, Star, ShieldCheck, Clock, Award, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BUSINESS } from "@/lib/business";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-glass-radial"
    >
      {/* Decorative grid */}
      <div className="absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

      {/* Floating glass orbs */}
      <motion.div
        aria-hidden
        className="absolute top-20 -left-20 w-72 h-72 rounded-full bg-primary/20 blur-3xl"
        animate={{
          y: [0, 30, 0],
          x: [0, 20, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute bottom-10 -right-20 w-96 h-96 rounded-full bg-accent/20 blur-3xl"
        animate={{
          y: [0, -30, 0],
          x: [0, -20, 0],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Cotización gratis en menos de 24 horas · Huaraz
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.05]"
            >
              Vidrio y aluminio que <br className="hidden sm:block" />
              <span className="text-gradient-teal">transforma</span> tu espacio
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 text-lg lg:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              En Vidrios y Aluminios "El Proletario" fabricamos e instalamos
              mamparas, ventanas, puertas de cristal, barandas y espejos a
              medida. Calidad y respaldo en Huaraz y todo el callejón de Huaylas.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
            >
              <Button asChild size="lg" className="rounded-full text-base h-12 px-7 group">
                <a href="#contacto">
                  Solicitar cotización
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full text-base h-12 px-7 bg-background/60 backdrop-blur"
              >
                <a href="#proyectos">
                  Ver proyectos
                </a>
              </Button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-10 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0"
            >
              {[
                { icon: Award, value: `+${BUSINESS.stats.projectsCompleted}`, label: "Proyectos" },
                { icon: ShieldCheck, value: `${BUSINESS.stats.satisfactionRate}%`, label: "Satisfacción" },
                { icon: Clock, value: BUSINESS.hoursShort, label: "Atención" },
              ].map((badge) => (
                <div
                  key={badge.label}
                  className="flex flex-col items-center lg:items-start gap-1"
                >
                  <badge.icon className="w-5 h-5 text-primary mb-1" />
                  <span className="text-xl font-bold">{badge.value}</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">
                    {badge.label}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Mobile-only compact rating card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="lg:hidden mt-6 flex items-center justify-center gap-4 p-4 glass-card rounded-2xl shadow-sm max-w-md mx-auto"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-background bg-gradient-to-br from-primary to-accent"
                  />
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1 mb-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-3 h-3 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">+{BUSINESS.stats.happyClients} clientes</span> confían en El Proletario
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right visual — hidden on mobile to prevent floating-card detachment */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-[4/5] sm:aspect-[5/5] max-w-md mx-auto">
              {/* Glass panel main */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl border border-white/20">
                {/* Animated gradient background simulating glass */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent/20 to-primary/40" />
                <motion.div
                  className="absolute inset-0 opacity-50"
                  style={{
                    background:
                      "linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.4) 50%, transparent 70%)",
                    backgroundSize: "200% 200%",
                  }}
                  animate={{
                    backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
                  }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Abstract glass shape — simulated mampara */}
                <svg
                  viewBox="0 0 400 500"
                  className="absolute inset-0 w-full h-full"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <defs>
                    <linearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.8)" />
                      <stop offset="50%" stopColor="rgba(255,255,255,0.3)" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0.5)" />
                    </linearGradient>
                    <linearGradient id="frameGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#064e3b" />
                      <stop offset="100%" stopColor="#022c22" />
                    </linearGradient>
                  </defs>
                  {/* Outer frame */}
                  <rect x="40" y="40" width="320" height="420" rx="8" fill="url(#frameGrad)" opacity="0.9" />
                  {/* Glass panels */}
                  <rect x="56" y="56" width="144" height="190" rx="3" fill="url(#glassGrad)" opacity="0.7" />
                  <rect x="200" y="56" width="144" height="190" rx="3" fill="url(#glassGrad)" opacity="0.7" />
                  <rect x="56" y="254" width="144" height="190" rx="3" fill="url(#glassGrad)" opacity="0.7" />
                  <rect x="200" y="254" width="144" height="190" rx="3" fill="url(#glassGrad)" opacity="0.7" />
                  {/* Reflections */}
                  <polygon points="56,56 110,56 80,246 56,246" fill="rgba(255,255,255,0.4)" />
                  <polygon points="200,56 230,56 210,246 200,246" fill="rgba(255,255,255,0.3)" />
                </svg>
              </div>

              {/* Floating glass card top-right */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="absolute -top-4 -right-4 sm:-right-8 glass-card rounded-2xl p-4 shadow-xl max-w-[180px]"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex -space-x-1">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-6 h-6 rounded-full border-2 border-background bg-gradient-to-br from-primary to-accent"
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-3 h-3 fill-accent text-accent" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">+{BUSINESS.stats.happyClients} clientes</p>
                <p className="text-sm font-semibold">Tu proyecto, nuestro compromiso</p>
              </motion.div>

              {/* Floating glass card bottom-left */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="absolute -bottom-4 -left-4 sm:-left-8 glass-card rounded-2xl p-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Respaldo</p>
                    <p className="text-sm font-semibold">Calidad garantizada</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Logos strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-16 lg:mt-24 pt-8 border-t border-border/60"
        >
          <p className="text-center text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
            Calidad garantizada por {BUSINESS.stats.yearsExperience} años de experiencia
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-60">
            {["Vidrio Templado", "Aluminio Nacional", "Acrílico Premium", "Accesorios Pro", "Calidad Real"].map((brand) => (
              <span key={brand} className="text-base lg:text-lg font-bold tracking-tight flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-primary" />
                {brand}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Live counter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="mt-10 flex justify-center"
        >
          <LiveCounter />
        </motion.div>
      </div>
    </section>
  );
}

function LiveCounter() {
  // Simulated real-time counter (in production, would connect to API)
  const [todayQuotes, setTodayQuotes] = useState(7);
  const [weekProjects, setWeekProjects] = useState(3);

  // Random increment simulation (purely cosmetic)
  useEffect(() => {
    const interval = setInterval(() => {
      // Small chance of increment to feel real
      if (Math.random() < 0.1) {
        setTodayQuotes((q) => q + 1);
      }
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, todayQuotes, {
        duration: 1.5,
        ease: "easeOut",
      });
      return controls.stop;
    }
  }, [isInView, todayQuotes, count]);

  return (
    <div
      ref={ref}
      className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-primary/5 border border-primary/20"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
      </span>
      <span className="text-sm font-medium">
        Hoy han cotizado <motion.span className="font-bold text-primary">{rounded}</motion.span>{" "}
        personas
      </span>
      <span className="text-muted-foreground text-sm hidden sm:inline">
        · {weekProjects} instalaciones esta semana
      </span>
    </div>
  );
}
