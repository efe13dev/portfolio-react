import {
  ArrowUpRight,
  Database,
  FileCode,
  LayoutGrid,
  Palette,
  Server,
  Shuffle,
  Smartphone,
  Sparkles,
  Workflow,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  SiAstro,
  SiCss3,
  SiDrizzle,
  SiGit,
  SiHono,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiShadcnui,
  SiSqlite,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/utils";

interface Skill {
  name: string;
  icon: React.ReactNode;
  color: string;
  description: string;
  docsUrl: string;
  featured?: boolean;
}

interface SkillCategory {
  id: string;
  name: string;
  icon: React.ReactNode;
  skills: Skill[];
}

interface FlatSkill extends Skill {
  categoryId: string;
  categoryName: string;
}

interface PhysicsBody {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  va: number;
  w: number;
  h: number;
}

const categories: SkillCategory[] = [
  {
    id: "lenguajes",
    name: "Lenguajes",
    icon: <FileCode aria-hidden="true" className="h-3.5 w-3.5" />,
    skills: [
      {
        name: "TypeScript",
        icon: <SiTypescript aria-hidden="true" className="h-5 w-5" />,
        color: "#3178C6",
        description: "Tipado estático y genéricos",
        docsUrl: "https://www.typescriptlang.org/docs/",
        featured: true,
      },
      {
        name: "JavaScript",
        icon: <SiJavascript aria-hidden="true" className="h-5 w-5" />,
        color: "#F7DF1E",
        description: "ES2023+ y asincronía",
        docsUrl: "https://developer.mozilla.org/es/docs/Web/JavaScript",
      },
    ],
  },
  {
    id: "frameworks",
    name: "Frameworks",
    icon: <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />,
    skills: [
      {
        name: "React",
        icon: <SiReact aria-hidden="true" className="h-5 w-5" />,
        color: "#61DAFB",
        description: "Hooks, Context y RSC",
        docsUrl: "https://react.dev/",
        featured: true,
      },
      {
        name: "Next.js",
        icon: <SiNextdotjs aria-hidden="true" className="h-5 w-5" />,
        color: "#F4F0EA",
        description: "App Router, SSR e ISR",
        docsUrl: "https://nextjs.org/docs",
      },
      {
        name: "Astro",
        icon: <SiAstro aria-hidden="true" className="h-5 w-5" />,
        color: "#FF5D01",
        description: "Islas y contenido",
        docsUrl: "https://docs.astro.build",
      },
    ],
  },
  {
    id: "estilos",
    name: "Estilos",
    icon: <Palette aria-hidden="true" className="h-3.5 w-3.5" />,
    skills: [
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss aria-hidden="true" className="h-5 w-5" />,
        color: "#38BDF8",
        description: "Utility-first y tokens",
        docsUrl: "https://tailwindcss.com/docs",
        featured: true,
      },
      {
        name: "CSS",
        icon: <SiCss3 aria-hidden="true" className="h-5 w-5" />,
        color: "#1572B6",
        description: "Grid, Flexbox y variables",
        docsUrl: "https://developer.mozilla.org/es/docs/Web/CSS",
      },
      {
        name: "shadcn/ui",
        icon: <SiShadcnui aria-hidden="true" className="h-5 w-5" />,
        color: "#E4E4E7",
        description: "UI accesible y Radix",
        docsUrl: "https://ui.shadcn.com/",
      },
    ],
  },
  {
    id: "backend",
    name: "Backend",
    icon: <Server aria-hidden="true" className="h-3.5 w-3.5" />,
    skills: [
      {
        name: "Node.js",
        icon: <SiNodedotjs aria-hidden="true" className="h-5 w-5" />,
        color: "#5FA04E",
        description: "Event Loop y Streams",
        docsUrl: "https://nodejs.org/en/docs",
      },
      {
        name: "Hono",
        icon: <SiHono aria-hidden="true" className="h-5 w-5" />,
        color: "#E36002",
        description: "API web ultraligera",
        docsUrl: "https://hono.dev/docs/",
      },
      {
        name: "Supabase",
        icon: <SiSupabase aria-hidden="true" className="h-5 w-5" />,
        color: "#3ECF8E",
        description: "Auth, Realtime y Storage",
        docsUrl: "https://supabase.com/docs",
        featured: true,
      },
    ],
  },
  {
    id: "bases-de-datos",
    name: "Bases de datos",
    icon: <Database aria-hidden="true" className="h-3.5 w-3.5" />,
    skills: [
      {
        name: "PostgreSQL",
        icon: <SiPostgresql aria-hidden="true" className="h-5 w-5" />,
        color: "#4DA8DA",
        description: "JSONB, CTEs y triggers",
        docsUrl: "https://www.postgresql.org/docs/",
        featured: true,
      },
      {
        name: "MySQL",
        icon: <SiMysql aria-hidden="true" className="h-5 w-5" />,
        color: "#5BA4CF",
        description: "SQL relacional e índices",
        docsUrl: "https://dev.mysql.com/doc/",
      },
      {
        name: "SQLite",
        icon: <SiSqlite aria-hidden="true" className="h-5 w-5" />,
        color: "#00A8E1",
        description: "SQL embebida ligera",
        docsUrl: "https://www.sqlite.org/docs.html",
      },
      {
        name: "Drizzle ORM",
        icon: <SiDrizzle aria-hidden="true" className="h-5 w-5" />,
        color: "#C5F74E",
        description: "ORM SQL type-safe",
        docsUrl: "https://orm.drizzle.team/docs/overview",
      },
    ],
  },
  {
    id: "devops",
    name: "DevOps & Móvil",
    icon: <Workflow aria-hidden="true" className="h-3.5 w-3.5" />,
    skills: [
      {
        name: "Git",
        icon: <SiGit aria-hidden="true" className="h-5 w-5" />,
        color: "#F05032",
        description: "Branching y CI/CD",
        docsUrl: "https://git-scm.com/doc",
        featured: true,
      },
      {
        name: "React Native",
        icon: <Smartphone aria-hidden="true" className="h-5 w-5" />,
        color: "#61DAFB",
        description: "Apps móviles con Expo",
        docsUrl: "https://reactnative.dev/docs/getting-started",
      },
    ],
  },
];

const allSkills: FlatSkill[] = categories.flatMap((category) =>
  category.skills.map((skill) => ({
    ...skill,
    categoryId: category.id,
    categoryName: category.name,
  })),
);

function getChipDimensions(skill: FlatSkill) {
  const w = skill.featured ? 252 : 228;
  const h = skill.featured ? 76 : 70;

  return { w, h };
}

const CLICK_DISTANCE_LIMIT = 6;
const MIN_SPEED = 0.12;
const CRUISE_SPEED = 0.22;
const MAX_SPEED = 7;
const SEPARATION_GAP = 6;

function separateBodies(bodies: PhysicsBody[], width: number, height: number) {
  const pad = 10;

  for (let pass = 0; pass < 12; pass++) {
    let moved = false;

    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        const a = bodies[i];
        const b = bodies[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const overlapX = (a.w + b.w) / 2 + SEPARATION_GAP - Math.abs(dx);
        const overlapY = (a.h + b.h) / 2 + SEPARATION_GAP - Math.abs(dy);

        if (overlapX > 0 && overlapY > 0) {
          moved = true;

          const nx = overlapX < overlapY ? (dx >= 0 ? 1 : -1) : 0;
          const ny = overlapX < overlapY ? 0 : dy >= 0 ? 1 : -1;
          const overlap = Math.min(overlapX, overlapY);

          a.x -= nx * (overlap * 0.5);
          a.y -= ny * (overlap * 0.5);
          b.x += nx * (overlap * 0.5);
          b.y += ny * (overlap * 0.5);

          a.x = Math.min(Math.max(a.x, a.w / 2 + pad), width - a.w / 2 - pad);
          a.y = Math.min(Math.max(a.y, a.h / 2 + pad), height - a.h / 2 - pad);
          b.x = Math.min(Math.max(b.x, b.w / 2 + pad), width - b.w / 2 - pad);
          b.y = Math.min(Math.max(b.y, b.h / 2 + pad), height - b.h / 2 - pad);
        }
      }
    }

    if (!moved) break;
  }
}

function PhysicsSkillArena({ activeCategory }: { activeCategory: string | null }) {
  const arenaRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bodiesRef = useRef<PhysicsBody[]>([]);
  const arenaSizeRef = useRef({ width: 0, height: 0 });
  const hoveredIndexRef = useRef<number>(-1);
  const dragRef = useRef<{
    index: number;
    offsetX: number;
    offsetY: number;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    lastTime: number;
  } | null>(null);

  const isInView = useInView(arenaRef, { threshold: 0.1 });

  const shakeBodies = useCallback(() => {
    bodiesRef.current.forEach((body) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.8 + Math.random() * 1.6;

      body.vx = Math.cos(angle) * speed;
      body.vy = Math.sin(angle) * speed;
      body.va = 0;
    });
  }, []);

  useEffect(() => {
    const arena = arenaRef.current;

    if (!arena) return;

    const syncChipStyles = () => {
      bodiesRef.current.forEach((body, i) => {
        const el = chipRefs.current[i];

        if (el) {
          el.style.width = `${body.w}px`;
          el.style.height = `${body.h}px`;
          el.style.transform = `translate3d(${body.x - body.w / 2}px, ${body.y - body.h / 2}px, 0) rotate(${body.angle}rad)`;
        }
      });
    };

    const initBodies = () => {
      const width = arena.clientWidth;
      const height = arena.clientHeight;

      arenaSizeRef.current = { width, height };

      const cols = width < 960 ? 3 : 4;
      const rows = Math.ceil(allSkills.length / cols);
      const cellW = width / cols;
      const cellH = height / rows;

      bodiesRef.current = allSkills.map((skill, i) => {
        const { w, h } = getChipDimensions(skill);
        const col = i % cols;
        const row = Math.floor(i / cols);
        const cx = cellW * (col + 0.5) + (Math.random() - 0.5) * 18;
        const cy = cellH * (row + 0.5) + (Math.random() - 0.5) * 14;
        const pad = 10;
        const x = Math.min(Math.max(cx, w / 2 + pad), width - w / 2 - pad);
        const y = Math.min(Math.max(cy, h / 2 + pad), height - h / 2 - pad);
        const dir = (i * 2.39996 + Math.random() * 0.4) % (Math.PI * 2);
        const speed = 0.15 + (i % 3) * 0.05;

        return {
          x,
          y,
          vx: Math.cos(dir) * speed,
          vy: Math.sin(dir) * speed,
          angle: 0,
          va: 0,
          w,
          h,
        };
      });

      separateBodies(bodiesRef.current, width, height);
      syncChipStyles();
    };

    initBodies();

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];

      if (!entry) return;

      const width = entry.contentRect.width;
      const height = entry.contentRect.height;

      if (!width || !height) return;

      const prevWidth = arenaSizeRef.current.width;
      const prevHeight = arenaSizeRef.current.height;
      const pad = 10;

      arenaSizeRef.current = { width, height };

      const significantResize =
        prevWidth > 0 &&
        prevHeight > 0 &&
        (Math.abs(width - prevWidth) > 40 || Math.abs(height - prevHeight) > 40);

      bodiesRef.current.forEach((body, i) => {
        const { w, h } = getChipDimensions(allSkills[i]);

        body.w = w;
        body.h = h;

        if (significantResize) {
          body.x = (body.x / prevWidth) * width;
          body.y = (body.y / prevHeight) * height;
        }

        body.x = Math.min(Math.max(body.x, w / 2 + pad), width - w / 2 - pad);
        body.y = Math.min(Math.max(body.y, h / 2 + pad), height - h / 2 - pad);
      });

      if (significantResize) {
        separateBodies(bodiesRef.current, width, height);
      }

      syncChipStyles();
    });

    resizeObserver.observe(arena);

    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    const arena = arenaRef.current;

    if (!arena || !isInView) return;

    let rafId = 0;
    let prevTime = performance.now();

    // shortcut: O(n^2) pairwise collision check for 17 chips, upgrade to spatial grid if >80 items
    const step = (now: number) => {
      const dtScale = Math.min(2, (now - prevTime) / 16.667);

      prevTime = now;

      const { width, height } = arenaSizeRef.current;
      const bodies = bodiesRef.current;
      const draggedIndex = dragRef.current?.index ?? -1;
      const hoveredIndex = hoveredIndexRef.current;
      const pad = 8;
      const gap = 6;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];

        if (i === draggedIndex || i === hoveredIndex) {
          b.angle *= 0.85;
          continue;
        }

        b.x += b.vx * dtScale;
        b.y += b.vy * dtScale;
        b.angle = 0;

        // Mantener deriva muy lenta y suave (amortigua lanzamientos y evita que se paren)
        const speed = Math.hypot(b.vx, b.vy);

        if (speed > CRUISE_SPEED) {
          const decay = Math.pow(0.965, dtScale);

          b.vx *= decay;
          b.vy *= decay;
        } else if (speed < MIN_SPEED) {
          const boost = speed > 0.005 ? MIN_SPEED / speed : 1;

          b.vx = speed > 0.005 ? b.vx * boost : CRUISE_SPEED;
          b.vy = speed > 0.005 ? b.vy * boost : CRUISE_SPEED;
        }

        // Rebote contra las paredes del contenedor
        const minX = b.w / 2 + pad;
        const maxX = width - b.w / 2 - pad;
        const minY = b.h / 2 + pad;
        const maxY = height - b.h / 2 - pad;

        if (b.x < minX) {
          b.x = minX;
          b.vx = Math.abs(b.vx);
        } else if (b.x > maxX) {
          b.x = maxX;
          b.vx = -Math.abs(b.vx);
        }

        if (b.y < minY) {
          b.y = minY;
          b.vy = Math.abs(b.vy);
        } else if (b.y > maxY) {
          b.y = maxY;
          b.vy = -Math.abs(b.vy);
        }
      }

      // Colisiones elásticas entre tarjetas
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const overlapX = (a.w + b.w) / 2 + gap - Math.abs(dx);
          const overlapY = (a.h + b.h) / 2 + gap - Math.abs(dy);

          if (overlapX > 0 && overlapY > 0) {
            const nx = overlapX < overlapY ? (dx >= 0 ? 1 : -1) : 0;
            const ny = overlapX < overlapY ? 0 : dy >= 0 ? 1 : -1;
            const overlap = Math.min(overlapX, overlapY);

            if (i === draggedIndex || i === hoveredIndex) {
              b.x += nx * overlap;
              b.y += ny * overlap;
              b.vx = a.vx * 0.8 + nx * 0.45;
              b.vy = a.vy * 0.8 + ny * 0.45;
            } else if (j === draggedIndex || j === hoveredIndex) {
              a.x -= nx * overlap;
              a.y -= ny * overlap;
              a.vx = b.vx * 0.8 - nx * 0.45;
              a.vy = b.vy * 0.8 - ny * 0.45;
            } else {
              a.x -= nx * (overlap * 0.5);
              a.y -= ny * (overlap * 0.5);
              b.x += nx * (overlap * 0.5);
              b.y += ny * (overlap * 0.5);

              const rvx = b.vx - a.vx;
              const rvy = b.vy - a.vy;
              const velAlongNormal = rvx * nx + rvy * ny;

              if (velAlongNormal < 0) {
                const restitution = 0.85;
                const impulse = (-(1 + restitution) * velAlongNormal) / 2;

                a.vx -= impulse * nx;
                a.vy -= impulse * ny;
                b.vx += impulse * nx;
                b.vy += impulse * ny;
              }
            }
          }
        }
      }

      // Sincronizar DOM directamente sin re-render de React: solo transform
      for (let i = 0; i < bodies.length; i++) {
        const el = chipRefs.current[i];

        if (!el) continue;

        const b = bodies[i];

        el.style.transform = `translate3d(${b.x - b.w / 2}px, ${b.y - b.h / 2}px, 0) rotate(${b.angle}rad)`;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(rafId);
  }, [isInView]);

  const handlePointerDown = (index: number, e: React.PointerEvent<HTMLDivElement>) => {
    const arena = arenaRef.current;
    const body = bodiesRef.current[index];

    if (!arena || !body) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = arena.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    dragRef.current = {
      index,
      offsetX: px - body.x,
      offsetY: py - body.y,
      startX: px,
      startY: py,
      lastX: px,
      lastY: py,
      lastTime: performance.now(),
    };

    body.vx = 0;
    body.vy = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const arena = arenaRef.current;

    if (!drag || !arena) return;

    const body = bodiesRef.current[drag.index];

    if (!body) return;

    const rect = arena.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const now = performance.now();
    const dt = Math.max(8, now - drag.lastTime);
    const pad = 8;
    const { width, height } = arenaSizeRef.current;

    const nextX = Math.min(Math.max(px - drag.offsetX, body.w / 2 + pad), width - body.w / 2 - pad);
    const nextY = Math.min(
      Math.max(py - drag.offsetY, body.h / 2 + pad),
      height - body.h / 2 - pad,
    );

    body.vx = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, ((px - drag.lastX) / dt) * 14));
    body.vy = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, ((py - drag.lastY) / dt) * 14));
    body.x = nextX;
    body.y = nextY;

    drag.lastX = px;
    drag.lastY = py;
    drag.lastTime = now;
  };

  const handlePointerUp = (index: number, e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const arena = arenaRef.current;

    if (!drag || !arena) return;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const rect = arena.getBoundingClientRect();
    const travel = Math.hypot(
      e.clientX - rect.left - drag.startX,
      e.clientY - rect.top - drag.startY,
    );

    dragRef.current = null;

    if (travel < CLICK_DISTANCE_LIMIT) {
      window.open(allSkills[index].docsUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#3d352e]/60 bg-gradient-to-b from-[#161412]/90 to-[#0c0b0a]">
      {/* Barra superior tipo consola */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3d352e]/40 bg-[#090807] px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px] text-[#b8aea2]/70">
          <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-[#e56b38]" />
          <span>ARENA FÍSICA 2D // ARRASTRA Y LANZA LAS TARJETAS · CLIC PARA DOCS</span>
        </div>

        <button
          type="button"
          onClick={shakeBodies}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#3d352e]/70 bg-[#161412] px-3 py-1 font-mono text-xs text-[#f4f0ea] transition-colors hover:border-[#e56b38] hover:text-[#e56b38]"
        >
          <Shuffle aria-hidden="true" className="h-3 w-3" />
          <span>Impulsar</span>
        </button>
      </div>

      {/* Contenedor fijo con física en vivo */}
      <div ref={arenaRef} className="relative h-[560px] w-full overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              radial-gradient(circle at 1px 1px, #3d352e 1px, transparent 0)
            `,
            backgroundSize: "28px 28px",
          }}
        />

        {allSkills.map((skill, index) => {
          const isDimmed = activeCategory !== null && skill.categoryId !== activeCategory;
          const isBoosted = activeCategory !== null && skill.categoryId === activeCategory;

          return (
            <div
              key={skill.name}
              ref={(el) => {
                chipRefs.current[index] = el;
              }}
              role="link"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  window.open(skill.docsUrl, "_blank", "noopener,noreferrer");
                }
              }}
              onPointerEnter={() => {
                hoveredIndexRef.current = index;
              }}
              onPointerLeave={() => {
                if (hoveredIndexRef.current === index) hoveredIndexRef.current = -1;
              }}
              onPointerDown={(e) => handlePointerDown(index, e)}
              onPointerMove={handlePointerMove}
              onPointerUp={(e) => handlePointerUp(index, e)}
              onPointerCancel={(e) => handlePointerUp(index, e)}
              style={{ "--skill": skill.color, willChange: "transform" } as React.CSSProperties}
              className={cn(
                "group absolute left-0 top-0 cursor-grab touch-none select-none focus-visible:outline-none active:z-30 active:cursor-grabbing",
                "transition-opacity duration-300",
                isDimmed ? "opacity-25" : "opacity-100",
              )}
            >
              <div
                className={cn(
                  "relative flex h-full w-full items-center gap-3 overflow-hidden rounded-2xl border bg-[#161412]/95 px-3.5 shadow-xl shadow-black/40 transition-all duration-200",
                  skill.featured
                    ? "border-[#e56b38]/55 hover:border-[#f59e0b]"
                    : "border-[#3d352e]/70 hover:border-[#e56b38]/80",
                  isBoosted ? "border-[#e56b38]/90 shadow-[0_0_18px_rgba(229,107,56,0.25)]" : "",
                  "group-focus-visible:border-[#e56b38]",
                )}
              >
                {skill.featured ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-0.5"
                    style={{
                      background: `linear-gradient(to right, transparent, ${skill.color}, transparent)`,
                    }}
                  />
                ) : null}

                <div
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/5 bg-[#0c0b0a]/80"
                  style={{ color: skill.color }}
                >
                  {skill.icon}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-sm font-semibold text-[#f4f0ea]">{skill.name}</p>
                    {skill.featured ? (
                      <span className="hidden rounded bg-[#e56b38]/20 px-1.5 py-0.5 font-mono text-[9px] uppercase text-[#e56b38] sm:inline">
                        Core
                      </span>
                    ) : null}
                  </div>
                  <p className="truncate text-[11px] text-[#b8aea2]/75">{skill.description}</p>
                </div>

                <ArrowUpRight
                  aria-hidden="true"
                  className="hidden h-3.5 w-3.5 shrink-0 text-[#b8aea2]/35 transition-colors group-hover:text-[#e56b38] sm:block"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SkillGrid({ activeCategory }: { activeCategory: string | null }) {
  const visibleSkills =
    activeCategory === null
      ? allSkills
      : allSkills.filter((skill) => skill.categoryId === activeCategory);

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {visibleSkills.map((skill) => (
        <a
          key={skill.name}
          href={skill.docsUrl}
          target="_blank"
          rel="noreferrer"
          className={cn(
            "group flex items-center gap-3 rounded-xl border bg-[#161412]/80 p-3.5 transition-colors duration-200 hover:border-[#e56b38]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e56b38]",
            skill.featured ? "border-[#e56b38]/45" : "border-[#3d352e]/50",
          )}
        >
          <div
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/5 bg-[#0c0b0a]/80"
            style={{ color: skill.color }}
          >
            {skill.icon}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <p className="truncate text-sm font-semibold text-[#f4f0ea]">{skill.name}</p>
              {skill.featured ? (
                <span className="rounded bg-[#e56b38]/20 px-1.5 py-0.5 font-mono text-[9px] uppercase text-[#e56b38]">
                  Core
                </span>
              ) : null}
            </div>
            <p className="truncate text-xs text-[#b8aea2]/85">{skill.description}</p>
          </div>
          <ArrowUpRight
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0 text-[#b8aea2]/35 transition-colors group-hover:text-[#e56b38]"
          />
        </a>
      ))}
    </div>
  );
}

function useCompactViewport() {
  const [compact, setCompact] = useState(() => window.matchMedia("(max-width: 767px)").matches);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const handleChange = () => setCompact(mediaQuery.matches);

    mediaQuery.addEventListener("change", handleChange);

    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return compact;
}

export function Skills() {
  const reduceMotion = useReducedMotion();
  const compact = useCompactViewport();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [gridOverride, setGridOverride] = useState<boolean | null>(null);

  const defaultGrid = compact || reduceMotion;
  const showGrid = gridOverride ?? defaultGrid;

  useEffect(() => {
    setGridOverride(null);
  }, [defaultGrid]);

  return (
    <section className="relative space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#3d352e]/35 pb-6 md:flex-row md:items-end">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#e56b38]">
            03 // STACK & HERRAMIENTAS
          </p>
          <h2 className="font-heading text-4xl text-[#f4f0ea] md:text-5xl">Habilidades técnicas</h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#b8aea2]/80">
          {showGrid
            ? "Filtra por disciplina y accede a la documentación oficial de cada tecnología del stack."
            : "Arrastra y lanza las tarjetas dentro de la caja o filtra por disciplina para resaltar cada bloque del stack."}
        </p>
      </div>

      {/* Filtro rápido que resalta tarjetas dentro de la misma caja sin romper la física */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveCategory(null)}
          className={cn(
            "rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors",
            activeCategory === null
              ? "border-[#e56b38] bg-[#e56b38] font-semibold text-[#0c0b0a]"
              : "border-[#3d352e]/60 bg-[#161412]/70 text-[#b8aea2] hover:border-[#e56b38]/60 hover:text-[#f4f0ea]",
          )}
        >
          Todas ({allSkills.length})
        </button>

        {categories.map((category) => {
          const isActive = activeCategory === category.id;

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(isActive ? null : category.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors",
                isActive
                  ? "border-[#e56b38] bg-[#e56b38] font-semibold text-[#0c0b0a]"
                  : "border-[#3d352e]/60 bg-[#161412]/70 text-[#b8aea2] hover:border-[#e56b38]/60 hover:text-[#f4f0ea]",
              )}
            >
              <span aria-hidden="true">{category.icon}</span>
              <span>{category.name}</span>
            </button>
          );
        })}

        {!reduceMotion && !compact ? (
          <button
            type="button"
            onClick={() => setGridOverride(!showGrid)}
            aria-label={showGrid ? "Cambiar a vista Arena 2D" : "Cambiar a vista Cuadrícula"}
            className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-[#3d352e]/70 bg-[#161412]/80 px-3 py-1.5 font-mono text-xs text-[#f4f0ea] transition-colors hover:border-[#e56b38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e56b38]"
          >
            {showGrid ? (
              <>
                <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-[#e56b38]" />
                <span>Arena 2D</span>
              </>
            ) : (
              <>
                <LayoutGrid aria-hidden="true" className="h-3.5 w-3.5 text-[#e56b38]" />
                <span>Cuadrícula</span>
              </>
            )}
          </button>
        ) : null}
      </div>

      {showGrid ? (
        <SkillGrid activeCategory={activeCategory} />
      ) : (
        <PhysicsSkillArena activeCategory={activeCategory} />
      )}
    </section>
  );
}
