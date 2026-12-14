import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, MessageCircle, X } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { STUDIO_INFO, buildWhatsAppUrl } from '../config/siteConfig';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const whatsappHref = buildWhatsAppUrl(
    'Olá Mariana! Visitei seu site e gostaria de conversar sobre um orçamento fotográfico.',
  );

  const navLinks = [
    { label: 'Sobre', href: isHome ? '#sobre' : '/#sobre' },
    { label: 'Especialidades', href: isHome ? '#especialidades' : '/#especialidades' },
    { label: 'Portfólio', href: isHome ? '#portfolio' : '/#portfolio' },
    { label: 'Contato', href: isHome ? '#contato' : '/#contato' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5] border-b border-[#E6E1DA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zona 1: Wordmark em uma linha */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-[#1A1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4538]"
        >
          {STUDIO_INFO.brandName}
        </Link>

        {/* Zona 2: 4 links concisos em linha única */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C5852]"
        >
          {navLinks.map((item) =>
            isHome ? (
              <a
                key={item.label}
                href={item.href}
                className="hover:text-[#1A1917] hover:underline underline-offset-4 decoration-[#2F4538] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4538]"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                className="hover:text-[#1A1917] hover:underline underline-offset-4 decoration-[#2F4538] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4538]"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        {/* Zona 3: 1 ação principal */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide text-[#FAF8F5] bg-[#2F4538] rounded-lg hover:bg-[#23352A] transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4538]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Falar no WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#1A1917] hover:bg-[#EFEAE2] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4538]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FAF8F5] border-t border-[#E6E1DA] px-4 py-5 space-y-2">
          {navLinks.map((item) =>
            isHome ? (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 px-2 text-base font-medium text-[#1A1917] hover:bg-[#EFEAE2] rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 px-2 text-base font-medium text-[#1A1917] hover:bg-[#EFEAE2] rounded-lg transition-colors"
              >
                {item.label}
              </Link>
            ),
          )}
          <div className="pt-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 px-4 text-sm font-semibold text-[#FAF8F5] bg-[#2F4538] rounded-lg hover:bg-[#23352A] transition-colors min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      )}
      {/* Barra sutil de progresso da rolagem */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[2px] bg-[#2F4538] origin-left"
        />
      )}
    </header>
  );
}
