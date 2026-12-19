import { ArrowDownToLine, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "about", index: "01", label: "Inicio" },
  { id: "projects", index: "02", label: "Proyectos" },
  { id: "skills", index: "03", label: "Stack" },
  { id: "contact", index: "04", label: "Contacto" },
];

export function Header() {
  const [activeSection, setActiveSection] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (element): element is HTMLElement => element !== null,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));

    const footer = document.querySelector("footer");

    const footerObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActiveSection("contact");
        }
      },
      { threshold: 0.1 },
    );

    if (footer) footerObserver.observe(footer);

    return () => {
      observer.disconnect();
      footerObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);

    if (element) {
      window.scrollTo({
        top: element.offsetTop - 88,
        behavior: "smooth",
      });
      setActiveSection(sectionId);
    }
    setMenuOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#3d352e]/40 bg-[#0c0b0a]/85 backdrop-blur-md">
      <nav className="container mx-auto flex max-w-6xl items-center justify-between gap-3 px-6 py-3.5">
        <button
          type="button"
          onClick={() => scrollToSection("about")}
          className="group flex items-center gap-2.5 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e56b38]"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#e56b38] shadow-[0_0_10px_#e56b38]"
          />
          <span className="font-mono text-sm font-medium tracking-tight text-[#f4f0ea]">
            efe_13
          </span>
          <span className="hidden font-mono text-xs text-[#b8aea2]/85 md:inline">/ full-stack</span>
        </button>

        <ul className="hidden items-center gap-1 sm:gap-2 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={cn(
                    "relative flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e56b38] sm:text-sm",
                    isActive
                      ? "bg-[#e56b38]/15 text-[#f4f0ea]"
                      : "text-[#b8aea2]/75 hover:bg-[#3d352e]/25 hover:text-[#f4f0ea]",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="hidden font-mono text-[11px] text-[#e56b38] md:inline"
                  >
                    {item.index}
                  </span>
                  <span>{item.label}</span>
                  {isActive ? (
                    <span className="absolute inset-x-2 -bottom-[15px] h-px bg-[#e56b38]" />
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="./CV_FranciscoAntonioLorcaMulero_2025_01.pdf"
            download
            className="group inline-flex items-center gap-2 rounded-lg border border-[#3d352e]/80 bg-[#161412]/80 px-3.5 py-1.5 font-mono text-xs font-medium text-[#f4f0ea] transition-all duration-200 hover:border-[#e56b38] hover:bg-[#3d352e]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e56b38]"
          >
            <span>CV.pdf</span>
            <ArrowDownToLine
              aria-hidden="true"
              className="h-3.5 w-3.5 text-[#e56b38] transition-transform duration-200 group-hover:translate-y-0.5"
            />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
            className="inline-flex items-center justify-center rounded-lg border border-[#3d352e]/80 bg-[#161412]/80 p-2 text-[#f4f0ea] transition-colors duration-200 hover:border-[#e56b38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e56b38] md:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Menu aria-hidden="true" className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <div
          id="mobile-nav"
          className="border-t border-[#3d352e]/40 bg-[#0c0b0a]/95 backdrop-blur-md md:hidden"
        >
          <ul className="container mx-auto max-w-6xl space-y-1 px-6 py-4">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e56b38]",
                      isActive
                        ? "bg-[#e56b38]/15 text-[#f4f0ea]"
                        : "text-[#b8aea2]/85 hover:bg-[#3d352e]/25 hover:text-[#f4f0ea]",
                    )}
                  >
                    <span aria-hidden="true" className="font-mono text-xs text-[#e56b38]">
                      {item.index}
                    </span>
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
