import { ArrowUpRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import { useReducedMotion } from "@/lib/useReducedMotion";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(!reduceMotion);

  useEffect(() => {
    if (reduceMotion) setIsPlaying(false);
  }, [reduceMotion]);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    if (isPlaying) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isPlaying]);

  return (
    <section className="relative pt-8 md:pt-16">
      {/* Cabecera de índice editorial */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#3d352e]/40 pb-4 font-mono text-xs text-[#b8aea2]">
        <div className="flex items-center gap-3">
          <span className="text-[#e56b38]">01 // PERFIL</span>
          <span className="text-[#3d352e]">—</span>
          <span>FRANCISCO ANTONIO LORCA MULERO</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e56b38] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e56b38]" />
          </span>
          <span className="text-[#f4f0ea]/85">Disponible para nuevos proyectos</span>
        </div>
      </div>

      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
        {/* Columna principal: Titular editorial + propuesta + CTAs */}
        <div className="space-y-8">
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#e56b38]">
              Desarrollador Web Full Stack
            </p>
            <h1 className="font-heading text-5xl leading-[1.04] text-[#f4f0ea] sm:text-6xl lg:text-7xl">
              efe_13
            </h1>
            <p className="font-heading text-xl leading-snug text-[#d4cbc0] sm:text-2xl lg:text-[1.65rem]">
              Software web y móvil pensado para resolver problemas reales, sin artificios.
            </p>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-[#f4f0ea]/80 md:text-lg">
            Construyo aplicaciones completas desde la base de datos hasta la interfaz: plataformas
            de gestión con autenticación, portales públicos en{" "}
            <span className="font-medium text-[#f4f0ea]">Next.js y TypeScript</span>, y aplicaciones
            móviles con <span className="font-medium text-[#f4f0ea]">React Native y Supabase</span>.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-[#e56b38] px-6 py-3.5 text-sm font-semibold text-[#0c0b0a] transition-all duration-200 hover:bg-[#f59e0b]"
            >
              <span>Ver proyectos reales</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            <a
              href="https://github.com/efe13dev"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#3d352e]/80 bg-[#161412]/70 px-5 py-3.5 text-sm font-medium text-[#f4f0ea] transition-colors duration-200 hover:border-[#e56b38] hover:bg-[#3d352e]/30"
            >
              <FaGithub aria-hidden="true" className="h-4 w-4 text-[#b8aea2]" />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/efe13-dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#3d352e]/80 bg-[#161412]/70 px-5 py-3.5 text-sm font-medium text-[#f4f0ea] transition-colors duration-200 hover:border-[#e56b38] hover:bg-[#3d352e]/30"
            >
              <FaLinkedin aria-hidden="true" className="h-4 w-4 text-[#e56b38]" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Columna derecha: Showreel HyperFrames protagonista */}
        <aside className="relative overflow-hidden rounded-2xl border border-[#3d352e]/60 bg-gradient-to-b from-[#161412]/90 to-[#0c0b0a]/95 p-3.5 shadow-2xl shadow-black/50 md:p-4">
          <div className="mb-3 flex items-center justify-between gap-3 px-1">
            <div className="flex min-w-0 items-center gap-2">
              <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-[#e56b38]" />
              <span className="truncate font-mono text-xs font-medium uppercase tracking-wider text-[#b8aea2]">
                Showreel // Arquitectura & Producción
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-2.5">
              <span className="font-mono text-[11px] text-[#e56b38]">00:09 LOOP</span>
              <button
                type="button"
                onClick={() => setIsPlaying((playing) => !playing)}
                aria-label={isPlaying ? "Pausar showreel" : "Reproducir showreel"}
                className="inline-flex items-center justify-center rounded-md border border-[#3d352e]/70 bg-[#161412] p-1.5 text-[#f4f0ea] transition-colors duration-200 hover:border-[#e56b38] hover:text-[#e56b38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e56b38]"
              >
                {isPlaying ? (
                  <Pause aria-hidden="true" className="h-3.5 w-3.5" />
                ) : (
                  <Play aria-hidden="true" className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#3d352e]/60 bg-[#090807]">
            <video
              ref={videoRef}
              poster="./hero-showreel-poster.webp"
              preload="metadata"
              loop
              muted
              playsInline
              className="aspect-video w-full object-cover"
            >
              <source src="./hero-showreel.mp4" type="video/mp4" />
            </video>
          </div>

          <div className="mt-3.5 grid grid-cols-3 gap-2 border-t border-[#3d352e]/35 pt-3 text-center">
            <div>
              <p className="font-mono text-sm font-semibold text-[#f4f0ea]">Frontend & SSR</p>
              <p className="font-mono text-[11px] text-[#b8aea2]/90">React · Next.js · Astro</p>
            </div>
            <div className="border-x border-[#3d352e]/35">
              <p className="font-mono text-sm font-semibold text-[#f4f0ea]">Backend & SQL</p>
              <p className="font-mono text-[11px] text-[#b8aea2]/90">Node · Hono · Supabase</p>
            </div>
            <div>
              <p className="font-mono text-sm font-semibold text-[#f4f0ea]">Móvil Nativo</p>
              <p className="font-mono text-[11px] text-[#b8aea2]/90">React Native · Expo</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
