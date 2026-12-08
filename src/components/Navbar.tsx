"use client";

import { useState, useRef, useEffect } from "react";
import { useLocale, localizeHref } from "@/i18n/LocaleContext";

type MenuKey = "product" | "resources" | "company";
type MenuItem = { label: string; description: string; href: string };

const menuDataPt: Record<MenuKey, { title: string; items: MenuItem[] }> = {
  product: {
    title: "Produto",
    items: [
      { label: "Contratação", description: "Simule antes de contratar", href: "/#contratacao" },
      { label: "Treinamento", description: "Trilhas até bater a nota", href: "/#treinamento" },
      { label: "Acompanhamento", description: "Veja quem travou", href: "/#acompanhamento" },
      { label: "Diagnóstico de vendas", description: "Para o vendedor: sua nota em 10 minutos", href: "/diagnostico" },
    ],
  },
  resources: {
    title: "Recursos",
    items: [
      { label: "Como funciona", description: "Entenda o fluxo completo", href: "/como-funciona" },
      { label: "Metodologia", description: "Como avaliamos um vendedor", href: "/metodologia" },
      { label: "Calculadora de ROI", description: "Quanto vale a conversão do seu time", href: "/calculadora" },
      { label: "Blog", description: "Artigos e novidades", href: "/blog" },
      { label: "Central de ajuda", description: "Dúvidas frequentes", href: "/ajuda" },
    ],
  },
  company: {
    title: "Empresa",
    items: [
      { label: "Sobre nós", description: "Conheça a Ramppy", href: "/sobre" },
      { label: "Contato", description: "Fale conosco", href: "/contato" },
      { label: "Parceiros", description: "Programa de parceiros", href: "/parceiros" },
    ],
  },
};

const menuDataEn: Record<MenuKey, { title: string; items: MenuItem[] }> = {
  product: {
    title: "Product",
    items: [
      { label: "Hiring", description: "Simulate before you hire", href: "/#contratacao" },
      { label: "Training", description: "Tracks until they hit the score", href: "/#treinamento" },
      { label: "Tracking", description: "See who's stuck", href: "/#acompanhamento" },
      { label: "How it works", description: "The step by step, on video", href: "/como-funciona" },
    ],
  },
  resources: {
    title: "Resources",
    items: [
      { label: "How it works", description: "Understand the full flow", href: "/como-funciona" },
      { label: "Methodology", description: "How we evaluate a sales rep", href: "/metodologia" },
      { label: "ROI calculator", description: "What your team's conversion is worth", href: "/calculadora" },
      { label: "Blog", description: "Articles and news", href: "/blog" },
      { label: "Help center", description: "Frequently asked questions", href: "/ajuda" },
    ],
  },
  company: {
    title: "Company",
    items: [
      { label: "About us", description: "Meet Ramppy", href: "/sobre" },
      { label: "Contact", description: "Get in touch", href: "/contato" },
      { label: "Partners", description: "Partner program", href: "/parceiros" },
    ],
  },
};

const menuDataEs: Record<MenuKey, { title: string; items: MenuItem[] }> = {
  product: {
    title: "Producto",
    items: [
      { label: "Contratación", description: "Simula antes de contratar", href: "/#contratacao" },
      { label: "Entrenamiento", description: "Rutas hasta alcanzar la nota", href: "/#treinamento" },
      { label: "Seguimiento", description: "Ve quién se trabó", href: "/#acompanhamento" },
      { label: "Cómo funciona", description: "El paso a paso en video", href: "/como-funciona" },
    ],
  },
  resources: {
    title: "Recursos",
    items: [
      { label: "Cómo funciona", description: "Entiende el flujo completo", href: "/como-funciona" },
      { label: "Metodología", description: "Cómo evaluamos a un vendedor", href: "/metodologia" },
      { label: "Calculadora de ROI", description: "Cuánto vale la conversión de tu equipo", href: "/calculadora" },
      { label: "Blog", description: "Artículos y novedades", href: "/blog" },
      { label: "Centro de ayuda", description: "Preguntas frecuentes", href: "/ajuda" },
    ],
  },
  company: {
    title: "Empresa",
    items: [
      { label: "Sobre nosotros", description: "Conoce Ramppy", href: "/sobre" },
      { label: "Contacto", description: "Habla con nosotros", href: "/contato" },
      { label: "Partners", description: "Programa de partners", href: "/parceiros" },
    ],
  },
};

const labels = {
  pt: {
    plans: "Créditos",
    cta: "Marcar teste grátis",
    whatsapp: "Olá, quero marcar um teste grátis da Ramppy",
  },
  en: {
    plans: "Credits",
    cta: "Book free trial",
    whatsapp: "Hi, I'd like to book a free trial of Ramppy",
  },
  es: {
    plans: "Créditos",
    cta: "Prueba gratis",
    whatsapp: "Hola, quiero agendar una prueba gratis de Ramppy",
  },
};

const menuOrder: MenuKey[] = ["product", "resources", "company"];

export default function Navbar() {
  const locale = useLocale();
  const menuData = locale === "en" ? menuDataEn : locale === "es" ? menuDataEs : menuDataPt;
  const lbl = labels[locale];

  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [closing, setClosing] = useState(false);
  const [hidden, setHidden] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const islandRef = useRef<HTMLDivElement>(null);
  const [dropdownStyle, setDropdownStyle] = useState<{ left: number; width: number; top: number } | null>(null);

  function closeMenu() {
    setClosing(true);
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      setOpenMenu(null);
      setClosing(false);
    }, 250);
  }

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (islandRef.current && !islandRef.current.contains(e.target as Node)) {
        closeMenu();
      }
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    let lastSignificantScrollTs = Date.now();
    function onScroll() {
      const y = window.scrollY;
      if (y < 80) {
        setHidden(false);
        lastSignificantScrollTs = Date.now();
      } else if (y > lastY + 4) {
        setHidden(true);
        lastSignificantScrollTs = Date.now();
      } else if (y < lastY - 4) {
        setHidden(false);
        lastSignificantScrollTs = Date.now();
      }
      lastY = y;
    }
    const idleInterval = setInterval(() => {
      if (Date.now() - lastSignificantScrollTs >= 6000) {
        setHidden(false);
      }
    }, 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearInterval(idleInterval);
    };
  }, []);

  function handleEnter(key: MenuKey) {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      setClosing(false);
    }
    if (islandRef.current) {
      const rect = islandRef.current.getBoundingClientRect();
      setDropdownStyle({
        left: rect.left,
        width: rect.width,
        top: rect.bottom,
      });
    }
    setOpenMenu(key);
  }

  function handleLeave() {
    timeoutRef.current = setTimeout(() => closeMenu(), 200);
  }

  const isAnyOpen = openMenu !== null;
  const homeHref = localizeHref(locale, "/");
  const plansHref = localizeHref(locale, "/#planos");
  const testeHref = `https://wa.me/5531995525157?text=${encodeURIComponent(lbl.whatsapp)}`;

  return (
    <>
      {/* Single header element: mobile nav + desktop spacer (no separator line) */}
      <header
        className={`flex relative z-50 lg:z-0 lg:-mb-[1px] transition-transform duration-300 ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="content-side rounded-r-lg" />
        <div className="content-center">
          <div className="flex items-center justify-between h-20 px-4 lg:hidden">
            <a href={homeHref} className="flex items-center shrink-0">
              <img src="/images/Logo Moderna Verde branco (1).png" alt="Ramppy" className="h-7 object-contain" />
            </a>
            <a
              href={testeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-[var(--font-fustat)] text-xs font-semibold px-4 py-2.5 rounded-full bg-primary-green text-white hover:bg-green-dark transition-all duration-300 inline-flex items-center gap-1.5"
            >
              {lbl.cta}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
          <div className="hidden lg:block h-20" />
        </div>
        <div className="content-side rounded-l-lg" />
      </header>

      {/* SVG filter for Liquid Glass refraction */}
      <svg aria-hidden="true" style={{ position: "absolute", width: 0, height: 0 }}>
        <filter id="liquid-glass" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.012" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="18" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      {/* Desktop Dynamic Island */}
      <div
        className={`hidden lg:block fixed top-5 left-1/2 z-50 w-max transition-transform duration-300 ${
          hidden && !isAnyOpen ? "-translate-x-1/2 -translate-y-[150%]" : "-translate-x-1/2 translate-y-0"
        }`}
        ref={islandRef}
      >
        {/* Island container */}
        <div
          className={`flex items-center gap-2 px-4 py-3 transition-all duration-300 ${
            isAnyOpen && !closing
              ? "bg-white rounded-t-[24px] shadow-[0_8px_60px_rgba(0,0,0,0.12)]"
              : "bg-white/60 rounded-full shadow-[0_0_40px_rgba(255,255,255,0.25),0_12px_50px_rgba(0,0,0,0.1),0_0_80px_rgba(255,255,255,0.15)]"
          }`}
          style={
            isAnyOpen && !closing
              ? undefined
              : {
                  backdropFilter: "url(#liquid-glass) blur(12px) saturate(1.6)",
                  WebkitBackdropFilter: "blur(12px) saturate(1.6)",
                }
          }
          onMouseLeave={handleLeave}
        >
          {/* Logo */}
          <a href={homeHref} className="flex items-center shrink-0 pl-2">
            <img src="/images/Logo Moderna Verde branco (1).png" alt="Ramppy" className="h-7 object-contain" />
          </a>

          {/* Nav links */}
          <nav className="flex items-center gap-0.5 ml-2">
            {menuOrder.map((key) => (
              <button
                key={key}
                className={`font-[var(--font-fustat)] text-[14px] font-semibold px-3.5 py-2 rounded-full flex items-center gap-1.5 transition-colors duration-200 ${
                  openMenu === key
                    ? "bg-gray-100 text-teal-dark"
                    : "text-gray-600 hover:bg-gray-50 hover:text-teal-dark"
                }`}
                onMouseEnter={() => handleEnter(key)}
                onClick={() => (openMenu === key ? closeMenu() : handleEnter(key))}
              >
                {menuData[key].title}
                <svg
                  width="9"
                  height="5"
                  viewBox="0 0 10 6"
                  fill="none"
                  className={`transition-transform duration-200 ${openMenu === key ? "rotate-180" : ""}`}
                >
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            ))}

            {/* Diagnóstico de vendas (B2C, só no Brasil): fica no topo também depois do lançamento */}
            {locale === "pt" && (
              <a
                href="/diagnostico"
                className="font-[var(--font-fustat)] text-[14px] font-semibold text-gray-600 pl-3.5 pr-2 py-2 rounded-full hover:bg-gray-50 hover:text-teal-dark transition-colors duration-200 inline-flex items-center gap-2"
                onMouseEnter={() => {
                  if (timeoutRef.current) clearTimeout(timeoutRef.current);
                  closeMenu();
                }}
              >
                Diagnóstico
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary-green bg-green-surface rounded-full px-2 py-0.5">Novo</span>
              </a>
            )}

            <a
              href={plansHref}
              className="font-[var(--font-fustat)] text-[14px] font-semibold text-gray-600 px-3.5 py-2 rounded-full hover:bg-gray-50 hover:text-teal-dark transition-colors duration-200"
              onMouseEnter={() => {
                if (timeoutRef.current) clearTimeout(timeoutRef.current);
                closeMenu();
              }}
            >
              {lbl.plans}
            </a>
          </nav>

          {/* CTA with animated glow ring */}
          <div className="relative inline-flex shrink-0 ml-1 rounded-full p-[2px] overflow-hidden">
            <div className="absolute inset-0 glow-ring-bg animate-spin-slow" aria-hidden="true" />
            <a
              href={testeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="relative font-[var(--font-fustat)] text-[13px] font-semibold px-5 py-2.5 rounded-full bg-primary-green text-white hover:bg-green-dark transition-all duration-300"
            >
              {lbl.cta}
            </a>
          </div>
        </div>

        {/* Dropdown — attached below the island */}
        {isAnyOpen && (
          <div
            key={closing ? "closing" : "open"}
            className={`${closing ? "animate-dropdown-close" : "animate-dropdown"}`}
            onMouseEnter={() => { if (timeoutRef.current) clearTimeout(timeoutRef.current); if (closeTimeoutRef.current) { clearTimeout(closeTimeoutRef.current); setClosing(false); } }}
            onMouseLeave={handleLeave}
          >
            <div className={`bg-white w-full shadow-[0_20px_60px_rgba(0,0,0,0.1)] rounded-b-[24px] transition-all duration-300 ${closing ? "opacity-0" : "opacity-100"}`}>
              <div className="border-t border-gray-100 mx-5" />
              <div className="px-8 py-7">
                <div className="grid grid-cols-3 gap-8">
                  {menuOrder.map((key) => (
                    <div key={key}>
                      <h3 className={`font-[var(--font-fustat)] text-xs font-bold uppercase tracking-wider mb-4 ${
                        openMenu === key ? "text-primary-green" : "text-gray-400"
                      }`}>
                        {menuData[key].title}
                      </h3>
                      <div className="flex flex-col gap-0.5">
                        {menuData[key].items.map((item) => (
                          <a
                            key={item.label}
                            href={localizeHref(locale, item.href)}
                            className="group flex flex-col gap-0.5 px-3 py-2.5 -mx-3 rounded-xl hover:bg-gray-50 transition-colors duration-150"
                            onClick={() => closeMenu()}
                          >
                            <span className="font-[var(--font-fustat)] text-sm font-semibold text-teal-dark group-hover:text-primary-green transition-colors">
                              {item.label}
                            </span>
                            <span className="text-xs text-gray-400">
                              {item.description}
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Backdrop blur — desktop only, when dropdown open */}
      {isAnyOpen && (
        <div
          className={`hidden lg:block fixed inset-0 z-40 bg-black/5 backdrop-blur-[2px] transition-all duration-500 ${closing ? "opacity-0" : "opacity-100"}`}
          style={{ animation: closing ? undefined : "fadeIn 0.5s ease-out" }}
          onClick={() => closeMenu()}
        />
      )}
    </>
  );
}
