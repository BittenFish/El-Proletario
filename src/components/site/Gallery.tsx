"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "./Reveal";
import { Maximize2, X, MoveHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

type Category = "todos" | "mamparas" | "ventanas" | "barandas" | "espejos";

type SceneType =
  | "shower"
  | "window-bay"
  | "railing"
  | "mirror"
  | "shower-double"
  | "railing-balcony";

interface Project {
  id: string;
  title: string;
  category: Exclude<Category, "todos">;
  location: string;
  scene: SceneType;
  description: string;
  date?: string;
  recent?: boolean;
}

const PROJECTS: Project[] = [
  {
    id: "p1",
    title: "Mampara Walk-In Premium",
    category: "mamparas",
    location: "Huaraz Centro",
    scene: "shower",
    description: "Mampara de vidrio templado 8mm con tratamiento hidrofóbico",
    date: "2026-07-15",
    recent: true,
  },
  {
    id: "p2",
    title: "Ventanal Corredizo 6 Hojas",
    category: "ventanas",
    location: "Carhuaz, Áncash",
    scene: "window-bay",
    description: "Cerramiento de terraza con vidrio y perfiles reforzados",
    date: "2026-07-01",
    recent: true,
  },
  {
    id: "p3",
    title: "Baranda Escalera Cristal",
    category: "barandas",
    location: "Yungay, Áncash",
    scene: "railing",
    description: "Baranda con vidrio laminado 8+8mm y perfilería inoxidable",
    date: "2026-06-20",
    recent: true,
  },
  {
    id: "p4",
    title: "Espejo Decorativo Biselado",
    category: "espejos",
    location: "Huaraz, Jr. José de la Mar",
    scene: "mirror",
    description: "Espejo con bisel fino y marco flotante para baño principal",
    date: "2026-06-10",
    recent: true,
  },
  {
    id: "p5",
    title: "Mampara Doble Puerta",
    category: "mamparas",
    location: "Caraz, Áncash",
    scene: "shower-double",
    description: "Mampara abatible con herrajes negros mate y vidrio 8mm",
    date: "2026-05-28",
  },
  {
    id: "p6",
    title: "Baranda Balcón Costa",
    category: "barandas",
    location: "Recuay, Áncash",
    scene: "railing-balcony",
    description: "Baranda de balcón con vidrio templado y fijación por puntos",
    date: "2026-05-15",
  },
];

const CATEGORIES: { value: Category; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "mamparas", label: "Mamparas" },
  { value: "ventanas", label: "Ventanas" },
  { value: "barandas", label: "Barandas" },
  { value: "espejos", label: "Espejos" },
];

export function Gallery() {
  const [active, setActive] = useState<Category>("todos");
  const [modal, setModal] = useState<Project | null>(null);
  const [showRecent, setShowRecent] = useState(true);

  const filtered =
    active === "todos"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === active);

  const recentProjects = PROJECTS.filter((p) => p.recent);

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("es-PE", { day: "numeric", month: "long", year: "numeric" });
  };

  return (
    <section id="proyectos" className="py-20 lg:py-28 bg-muted/30 relative">
      <div className="container mx-auto px-4">
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Portafolio
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Proyectos que <span className="text-gradient-teal">hablan por sí solos</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Una selección de nuestros trabajos recientes en Huaraz y el Callejón de Huaylas. Haz clic para
            ver el antes y después.
          </p>
        </Reveal>

        {/* Últimos proyectos realizados */}
        {showRecent && recentProjects.length > 0 && (
          <Reveal delay={0.05} className="mb-12">
            <div className="rounded-3xl bg-gradient-to-br from-primary to-primary/85 text-primary-foreground p-6 lg:p-8 shadow-xl">
              <div className="flex items-center justify-between flex-wrap gap-4 mb-5">
                <div>
                  <h3 className="text-xl lg:text-2xl font-bold flex items-center gap-2">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-accent" />
                    </span>
                    Últimos proyectos realizados
                  </h3>
                  <p className="text-sm opacity-90 mt-1">Trabajos recientes terminados en las últimas semanas</p>
                </div>
                <button
                  onClick={() => setShowRecent(false)}
                  className="text-xs opacity-80 hover:opacity-100 underline"
                >
                  Ver todos los proyectos ↓
                </button>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {recentProjects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => setModal(project)}
                    className="group text-left rounded-2xl bg-white/10 backdrop-blur p-3 hover:bg-white/20 transition-colors"
                  >
                    <div className="aspect-square rounded-xl overflow-hidden mb-2 relative">
                      <ProjectScene scene={project.scene} variant="after" />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-accent text-accent-foreground text-[9px] font-bold uppercase tracking-wider">
                        Nuevo
                      </span>
                    </div>
                    <p className="text-xs font-bold line-clamp-1">{project.title}</p>
                    <p className="text-[10px] opacity-80 line-clamp-1">{project.location}</p>
                    <p className="text-[10px] opacity-70 mt-0.5">{formatDate(project.date)}</p>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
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

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onOpen={() => setModal(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal */}
        <AnimatePresence>
          {modal && (
            <BeforeAfterModal project={modal} onClose={() => setModal(null)} />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group cursor-pointer"
      onClick={onOpen}
    >
      <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-border shadow-sm group-hover:shadow-xl transition-shadow">
        {/* Project scene */}
        <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
          <ProjectScene scene={project.scene} variant="after" />
        </div>

        {/* Dark gradient overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        {/* Before badge */}
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
          <MoveHorizontal className="w-3 h-3" />
          Ver antes/después
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="text-white text-center p-6">
            <Maximize2 className="w-8 h-8 mx-auto mb-3" />
            <p className="text-sm font-medium">Click para explorar</p>
          </div>
        </div>

        {/* Bottom info */}
        <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
          <div className="flex items-center justify-between mb-1">
            <p className="text-xs uppercase tracking-wider opacity-80">
              {project.location}
            </p>
            {project.date && (
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/20 backdrop-blur">
                {new Date(project.date).toLocaleDateString("es-PE", { month: "short", year: "numeric" })}
              </span>
            )}
          </div>
          <h3 className="text-lg font-bold leading-tight">{project.title}</h3>
          <p className="text-xs opacity-90 mt-1 line-clamp-1">
            {project.description}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

/* ---------- Scene renderers ---------- */

function ProjectScene({
  scene,
  variant,
}: {
  scene: SceneType;
  variant: "before" | "after";
}) {
  // Before = old/worn look (beige tile, no glass)
  // After = polished glass installation
  const isAfter = variant === "after";

  if (scene === "shower") {
    return isAfter ? <ShowerAfter /> : <ShowerBefore />;
  }
  if (scene === "shower-double") {
    return isAfter ? <ShowerDoubleAfter /> : <ShowerBefore />;
  }
  if (scene === "window-bay") {
    return isAfter ? <WindowBayAfter /> : <WindowBayBefore />;
  }
  if (scene === "railing") {
    return isAfter ? <RailingAfter /> : <RailingBefore />;
  }
  if (scene === "railing-balcony") {
    return isAfter ? <BalconyAfter /> : <RailingBefore />;
  }
  if (scene === "mirror") {
    return isAfter ? <MirrorAfter /> : <MirrorBefore />;
  }
  return null;
}

function ShowerAfter() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <defs>
        <linearGradient id="bath1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e0f2f1" />
          <stop offset="100%" stopColor="#b2dfdb" />
        </linearGradient>
        <linearGradient id="glass1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.85)" />
          <stop offset="50%" stopColor="rgba(220,240,238,0.55)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.7)" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#bath1)" />
      {/* Wall tiles */}
      <g opacity="0.4">
        {Array.from({ length: 6 }).map((_, i) =>
          Array.from({ length: 8 }).map((_, j) => (
            <rect
              key={`${i}-${j}`}
              x={i * 70}
              y={j * 65}
              width="65"
              height="60"
              fill="none"
              stroke="#80cbc4"
              strokeWidth="0.5"
            />
          ))
        )}
      </g>
      {/* Floor */}
      <rect x="0" y="430" width="400" height="70" fill="#5d4037" opacity="0.7" />
      {/* Shower floor accent */}
      <rect x="60" y="380" width="280" height="50" fill="#4e342e" opacity="0.4" />
      {/* Glass panel */}
      <rect x="60" y="60" width="280" height="380" rx="4" fill="url(#glass1)" stroke="#0f766e" strokeWidth="3" />
      {/* Top bar */}
      <rect x="55" y="55" width="290" height="12" rx="3" fill="#134e4a" />
      {/* Bottom seal */}
      <rect x="55" y="435" width="290" height="10" rx="3" fill="#134e4a" />
      {/* Handle */}
      <circle cx="310" cy="240" r="14" fill="#134e4a" />
      <circle cx="310" cy="240" r="9" fill="none" stroke="#7f9" strokeWidth="2" opacity="0.5" />
      {/* Water drops */}
      <g opacity="0.6">
        <circle cx="120" cy="180" r="3" fill="white" />
        <circle cx="180" cy="260" r="2.5" fill="white" />
        <circle cx="240" cy="200" r="2" fill="white" />
        <circle cx="100" cy="320" r="2.5" fill="white" />
        <circle cx="220" cy="350" r="3" fill="white" />
      </g>
      {/* Reflection */}
      <polygon points="60,60 130,60 80,440 60,440" fill="rgba(255,255,255,0.45)" />
    </svg>
  );
}

function ShowerBefore() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <defs>
        <linearGradient id="bath1b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#efebe9" />
          <stop offset="100%" stopColor="#d7ccc8" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#bath1b)" />
      {/* Old tiles */}
      <g opacity="0.5">
        {Array.from({ length: 6 }).map((_, i) =>
          Array.from({ length: 8 }).map((_, j) => (
            <rect
              key={`${i}-${j}`}
              x={i * 70}
              y={j * 65}
              width="65"
              height="60"
              fill="none"
              stroke="#a1887f"
              strokeWidth="0.5"
            />
          ))
        )}
      </g>
      {/* Floor */}
      <rect x="0" y="430" width="400" height="70" fill="#5d4037" opacity="0.7" />
      {/* Old curtain rod */}
      <line x1="60" y1="80" x2="340" y2="80" stroke="#795548" strokeWidth="3" />
      {/* Curtain */}
      <path
        d="M 60 80 Q 80 200 65 350 Q 70 410 60 440 L 340 440 Q 330 410 335 350 Q 320 200 340 80 Z"
        fill="#bcaaa4"
        opacity="0.7"
      />
      {/* Wrinkles */}
      <path
        d="M 90 100 Q 95 250 90 430 M 130 100 Q 135 250 130 430 M 170 100 Q 175 250 170 430 M 210 100 Q 215 250 210 430 M 250 100 Q 255 250 250 430 M 290 100 Q 295 250 290 430"
        fill="none"
        stroke="#8d6e63"
        strokeWidth="1.5"
        opacity="0.6"
      />
    </svg>
  );
}

function ShowerDoubleAfter() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <defs>
        <linearGradient id="bath2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3e5f5" />
          <stop offset="100%" stopColor="#e1bee7" />
        </linearGradient>
        <linearGradient id="glass2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.85)" />
          <stop offset="100%" stopColor="rgba(220,200,230,0.55)" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#bath2)" />
      {/* Wall tiles */}
      <g opacity="0.3">
        {Array.from({ length: 6 }).map((_, i) =>
          Array.from({ length: 8 }).map((_, j) => (
            <rect
              key={`${i}-${j}`}
              x={i * 70}
              y={j * 65}
              width="65"
              height="60"
              fill="none"
              stroke="#9c27b0"
              strokeWidth="0.4"
            />
          ))
        )}
      </g>
      <rect x="0" y="430" width="400" height="70" fill="#4a148c" opacity="0.6" />
      {/* Two glass panels with center hinge */}
      <rect x="60" y="60" width="135" height="380" rx="4" fill="url(#glass2)" stroke="#1a1a1a" strokeWidth="2.5" />
      <rect x="205" y="60" width="135" height="380" rx="4" fill="url(#glass2)" stroke="#1a1a1a" strokeWidth="2.5" />
      {/* Top frame */}
      <rect x="55" y="55" width="290" height="12" rx="3" fill="#1a1a1a" />
      <rect x="55" y="435" width="290" height="10" rx="3" fill="#1a1a1a" />
      {/* Center hinge */}
      <rect x="195" y="55" width="10" height="390" fill="#1a1a1a" />
      {/* Handles */}
      <rect x="180" y="230" width="8" height="35" rx="3" fill="#1a1a1a" />
      <rect x="212" y="230" width="8" height="35" rx="3" fill="#1a1a1a" />
      {/* Reflections */}
      <polygon points="60,60 110,60 80,440 60,440" fill="rgba(255,255,255,0.45)" />
      <polygon points="205,60 240,60 220,440 205,440" fill="rgba(255,255,255,0.35)" />
    </svg>
  );
}

function WindowBayAfter() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <defs>
        <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bbdefb" />
          <stop offset="60%" stopColor="#e3f2fd" />
          <stop offset="100%" stopColor="#fff3e0" />
        </linearGradient>
        <linearGradient id="glass3" x1="0" y1="0" x2="1" y2="0.5">
          <stop offset="0%" stopColor="rgba(200,225,255,0.7)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.55)" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#sky1)" />
      {/* Mountains */}
      <polygon points="0,300 80,200 140,260 220,180 320,250 400,210 400,500 0,500" fill="#90caf9" opacity="0.6" />
      <polygon points="0,340 100,260 200,310 300,240 400,290 400,500 0,500" fill="#64b5f6" opacity="0.5" />
      {/* Building silhouette */}
      <rect x="50" y="220" width="80" height="120" fill="#90a4ae" opacity="0.4" />
      <rect x="280" y="240" width="90" height="110" fill="#90a4ae" opacity="0.4" />
      {/* Window frame */}
      <rect x="40" y="60" width="320" height="380" rx="6" fill="none" stroke="#0d4744" strokeWidth="6" />
      {/* Horizontal mullion */}
      <line x1="40" y1="250" x2="360" y2="250" stroke="#0d4744" strokeWidth="4" />
      {/* Vertical mullions */}
      <line x1="146" y1="60" x2="146" y2="440" stroke="#0d4744" strokeWidth="4" />
      <line x1="253" y1="60" x2="253" y2="440" stroke="#0d4744" strokeWidth="4" />
      {/* Glass panels with reflection */}
      <rect x="46" y="66" width="94" height="178" fill="url(#glass3)" />
      <rect x="153" y="66" width="94" height="178" fill="url(#glass3)" />
      <rect x="260" y="66" width="94" height="178" fill="url(#glass3)" />
      <rect x="46" y="256" width="94" height="178" fill="url(#glass3)" />
      <rect x="153" y="256" width="94" height="178" fill="url(#glass3)" />
      <rect x="260" y="256" width="94" height="178" fill="url(#glass3)" />
      {/* Reflections on each pane */}
      <g opacity="0.6">
        <polygon points="46,66 80,66 60,244 46,244" fill="white" />
        <polygon points="153,66 180,66 165,244 153,244" fill="white" />
        <polygon points="260,66 290,66 275,244 260,244" fill="white" />
        <polygon points="46,256 80,256 60,434 46,434" fill="white" />
        <polygon points="153,256 180,256 165,434 153,434" fill="white" />
        <polygon points="260,256 290,256 275,434 260,434" fill="white" />
      </g>
    </svg>
  );
}

function WindowBayBefore() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <defs>
        <linearGradient id="sky1b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cfd8dc" />
          <stop offset="100%" stopColor="#eceff1" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#sky1b)" />
      {/* Old wooden frame */}
      <rect x="40" y="60" width="320" height="380" rx="6" fill="none" stroke="#5d4037" strokeWidth="8" />
      {/* Cross frame (old style) */}
      <line x1="40" y1="250" x2="360" y2="250" stroke="#5d4037" strokeWidth="6" />
      <line x1="200" y1="60" x2="200" y2="440" stroke="#5d4037" strokeWidth="6" />
      {/* Old glass (dirty) */}
      <rect x="48" y="68" width="144" height="174" fill="#b0bec5" opacity="0.6" />
      <rect x="208" y="68" width="144" height="174" fill="#b0bec5" opacity="0.6" />
      <rect x="48" y="258" width="144" height="174" fill="#b0bec5" opacity="0.6" />
      <rect x="208" y="258" width="144" height="174" fill="#b0bec5" opacity="0.6" />
      {/* Cracks / stains */}
      <path d="M 100 100 L 130 180 L 90 220" stroke="#78909c" strokeWidth="1" fill="none" opacity="0.8" />
      <path d="M 240 280 L 280 350 L 320 320" stroke="#78909c" strokeWidth="1" fill="none" opacity="0.8" />
      {/* Peeling paint */}
      <path d="M 50 75 L 80 75 L 60 95 Z" fill="#8d6e63" />
      <path d="M 350 430 L 320 430 L 340 410 Z" fill="#8d6e63" />
    </svg>
  );
}

function RailingAfter() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <defs>
        <linearGradient id="hall1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fafafa" />
          <stop offset="100%" stopColor="#eeeeee" />
        </linearGradient>
        <linearGradient id="glass4" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.85)" />
          <stop offset="100%" stopColor="rgba(180,220,210,0.5)" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#hall1)" />
      {/* Floor (marble look) */}
      <rect x="0" y="380" width="400" height="120" fill="#d7ccc8" />
      <g opacity="0.4">
        <line x1="0" y1="400" x2="400" y2="395" stroke="#a1887f" strokeWidth="0.8" />
        <line x1="0" y1="430" x2="400" y2="425" stroke="#a1887f" strokeWidth="0.8" />
        <line x1="0" y1="460" x2="400" y2="455" stroke="#a1887f" strokeWidth="0.8" />
        <line x1="100" y1="380" x2="105" y2="500" stroke="#a1887f" strokeWidth="0.8" />
        <line x1="220" y1="380" x2="225" y2="500" stroke="#a1887f" strokeWidth="0.8" />
        <line x1="330" y1="380" x2="335" y2="500" stroke="#a1887f" strokeWidth="0.8" />
      </g>
      {/* Stair shadow */}
      <polygon points="0,380 120,380 80,300 0,300" fill="#bcaaa4" opacity="0.4" />
      <polygon points="120,380 240,380 200,300 80,300" fill="#a1887f" opacity="0.3" />
      {/* Glass railing */}
      <rect x="60" y="100" width="280" height="280" rx="3" fill="url(#glass4)" stroke="#1a1a1a" strokeWidth="2.5" />
      {/* Top handrail */}
      <rect x="55" y="95" width="290" height="14" rx="4" fill="#37474f" />
      {/* Bottom clamp */}
      <rect x="55" y="375" width="290" height="10" rx="3" fill="#37474f" />
      {/* Standoffs */}
      {[100, 200, 300].map((x) => (
        <g key={x}>
          <circle cx={x} cy="380" r="8" fill="#37474f" />
          <circle cx={x} cy="380" r="4" fill="#90a4ae" />
        </g>
      ))}
      {/* Reflection */}
      <polygon points="60,100 110,100 80,380 60,380" fill="rgba(255,255,255,0.5)" />
      <polygon points="270,100 310,100 290,380 270,380" fill="rgba(255,255,255,0.3)" />
    </svg>
  );
}

function RailingBefore() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <defs>
        <linearGradient id="hall1b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#efebe9" />
          <stop offset="100%" stopColor="#d7ccc8" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#hall1b)" />
      {/* Floor */}
      <rect x="0" y="380" width="400" height="120" fill="#bcaaa4" />
      {/* Old wooden balusters */}
      <rect x="55" y="105" width="290" height="8" fill="#5d4037" />
      <rect x="55" y="375" width="290" height="8" fill="#5d4037" />
      {[80, 130, 180, 230, 280, 320].map((x) => (
        <g key={x}>
          <rect x={x - 4} y="113" width="8" height="262" fill="#5d4037" />
          <rect x={x - 8} y="200" width="16" height="6" fill="#5d4037" />
          <rect x={x - 8} y="280" width="16" height="6" fill="#5d4037" />
        </g>
      ))}
      {/* Decorative curve */}
      <path d="M 60 113 Q 200 200 340 113" fill="none" stroke="#5d4037" strokeWidth="3" />
    </svg>
  );
}

function BalconyAfter() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <defs>
        <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4fc3f7" />
          <stop offset="60%" stopColor="#b3e5fc" />
          <stop offset="100%" stopColor="#fff8e1" />
        </linearGradient>
        <linearGradient id="glass5" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.8)" />
          <stop offset="100%" stopColor="rgba(190,225,255,0.4)" />
        </linearGradient>
        <linearGradient id="ocean1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0288d1" />
          <stop offset="100%" stopColor="#01579b" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#sky2)" />
      {/* Ocean */}
      <rect x="0" y="280" width="400" height="100" fill="url(#ocean1)" opacity="0.6" />
      {/* Sun */}
      <circle cx="320" cy="120" r="40" fill="#fff59d" opacity="0.8" />
      {/* Building floors */}
      <rect x="0" y="380" width="400" height="120" fill="#bcaaa4" />
      <g opacity="0.5">
        <line x1="0" y1="420" x2="400" y2="420" stroke="#5d4037" strokeWidth="0.8" />
        <line x1="0" y1="460" x2="400" y2="460" stroke="#5d4037" strokeWidth="0.8" />
      </g>
      {/* Glass railing */}
      <rect x="40" y="200" width="320" height="180" rx="3" fill="url(#glass5)" stroke="#1a1a1a" strokeWidth="2.5" />
      {/* Top rail */}
      <rect x="35" y="195" width="330" height="14" rx="4" fill="#263238" />
      {/* Bottom rail */}
      <rect x="35" y="375" width="330" height="10" rx="3" fill="#263238" />
      {/* Vertical posts */}
      {[80, 160, 240, 320].map((x) => (
        <rect key={x} x={x - 2} y="200" width="4" height="180" fill="#263238" opacity="0.6" />
      ))}
      {/* Reflections */}
      <polygon points="40,200 100,200 70,380 40,380" fill="rgba(255,255,255,0.5)" />
      <polygon points="280,200 340,200 310,380 280,380" fill="rgba(255,255,255,0.3)" />
      {/* Sky reflection on top */}
      <rect x="40" y="200" width="320" height="60" fill="rgba(255,200,150,0.2)" />
    </svg>
  );
}

function MirrorAfter() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <defs>
        <linearGradient id="wall1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fafafa" />
          <stop offset="100%" stopColor="#f5f5f5" />
        </linearGradient>
        <linearGradient id="mirror1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(220,240,255,0.95)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.85)" />
          <stop offset="100%" stopColor="rgba(200,225,255,0.9)" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#wall1)" />
      {/* Wall accent */}
      <rect x="0" y="350" width="400" height="150" fill="#efebe9" />
      {/* Vanity (counter) */}
      <rect x="40" y="380" width="320" height="60" rx="4" fill="#5d4037" />
      <rect x="40" y="440" width="320" height="10" fill="#3e2723" />
      {/* Sink */}
      <ellipse cx="200" cy="410" rx="60" ry="15" fill="#212121" opacity="0.4" />
      {/* Mirror frame */}
      <rect x="80" y="60" width="240" height="300" rx="8" fill="none" stroke="#b8860b" strokeWidth="6" />
      {/* Mirror surface */}
      <rect x="86" y="66" width="228" height="288" rx="4" fill="url(#mirror1)" />
      {/* Beveled edge */}
      <rect x="92" y="72" width="216" height="276" rx="2" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
      {/* Reflections */}
      <polygon points="86,66 140,66 100,354 86,354" fill="rgba(255,255,255,0.7)" />
      <polygon points="280,66 314,66 290,354 280,354" fill="rgba(255,255,255,0.4)" />
      {/* Decorative top etching */}
      <g opacity="0.4">
        <path d="M 160 80 Q 200 70 240 80" fill="none" stroke="#b8860b" strokeWidth="1.5" />
        <circle cx="200" cy="80" r="3" fill="#b8860b" />
      </g>
      {/* Wall sconces */}
      <circle cx="50" cy="180" r="14" fill="#fff9c4" opacity="0.7" />
      <circle cx="50" cy="180" r="8" fill="#fff59d" />
      <circle cx="350" cy="180" r="14" fill="#fff9c4" opacity="0.7" />
      <circle cx="350" cy="180" r="8" fill="#fff59d" />
    </svg>
  );
}

function MirrorBefore() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <defs>
        <linearGradient id="wall1b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#efebe9" />
          <stop offset="100%" stopColor="#d7ccc8" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#wall1b)" />
      <rect x="0" y="350" width="400" height="150" fill="#bcaaa4" />
      {/* Old wooden vanity */}
      <rect x="40" y="380" width="320" height="60" rx="2" fill="#5d4037" />
      {/* Small old mirror */}
      <rect x="150" y="100" width="100" height="180" rx="2" fill="none" stroke="#5d4037" strokeWidth="4" />
      <rect x="154" y="104" width="92" height="172" fill="#b0bec5" opacity="0.7" />
      {/* Dark spots */}
      <circle cx="180" cy="150" r="6" fill="#546e7a" opacity="0.5" />
      <circle cx="220" cy="220" r="8" fill="#546e7a" opacity="0.5" />
      <path d="M 170 120 L 200 180" stroke="#37474f" strokeWidth="0.8" opacity="0.7" />
    </svg>
  );
}

function BeforeAfterModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const [pos, setPos] = useState(50);
  const rangeRef = useRef<HTMLInputElement>(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="relative w-full max-w-3xl bg-card rounded-3xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          aria-label="Cerrar"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 backdrop-blur text-white flex items-center justify-center hover:bg-black/70 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 border-b border-border">
          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
            {project.location}
          </p>
          <h3 className="text-2xl font-bold">{project.title}</h3>
          <p className="text-sm text-muted-foreground mt-1">
            {project.description}
          </p>
        </div>

        {/* Before/After slider */}
        <div className="relative aspect-[4/3] select-none overflow-hidden">
          {/* After (full) */}
          <div className="absolute inset-0">
            <ProjectScene scene={project.scene} variant="after" />
          </div>
          <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/80 backdrop-blur text-xs font-bold uppercase tracking-wider text-black">
            Después
          </span>

          {/* Before (clipped) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${pos}%` }}
          >
            <div
              className="absolute inset-0"
              style={{ width: `${100 * (100 / pos)}%` }}
            >
              <ProjectScene scene={project.scene} variant="before" />
            </div>
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/80 backdrop-blur text-xs font-bold uppercase tracking-wider text-black">
              Antes
            </span>
          </div>

          {/* Divider handle */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-white shadow-lg pointer-events-none"
            style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center">
              <MoveHorizontal className="w-6 h-6 text-primary" />
            </div>
          </div>

          {/* Range input */}
          <input
            ref={rangeRef}
            type="range"
            min="0"
            max="100"
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            className="ba-range absolute inset-0 w-full h-full z-10"
            aria-label="Comparar antes y después"
          />
        </div>

        <div className="p-6 grid sm:grid-cols-3 gap-4 border-t border-border">
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">
              Material
            </p>
            <p className="font-semibold">Vidrio templado</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">
              Espesor
            </p>
            <p className="font-semibold">10mm</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">
              Soporte
            </p>
            <p className="font-semibold">Post-venta</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
