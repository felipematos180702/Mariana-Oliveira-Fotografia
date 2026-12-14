import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  X,
} from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  EVENT_CATEGORIES,
  EventCategoryId,
  PORTFOLIO_PHOTOS,
  PortfolioPhoto,
  STUDIO_INFO,
  buildWhatsAppUrl,
} from '../config/siteConfig';
import { ResilientImage } from '../components/ResilientImage';
import { RevealOnScroll } from '../components/RevealOnScroll';

type FilterValue = 'todos' | EventCategoryId;

export function HomePage() {
  const [activeCategory, setActiveCategory] = useState<FilterValue>('todos');
  const [lightboxPhoto, setLightboxPhoto] = useState<PortfolioPhoto | null>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });
  const heroParallaxY = useTransform(heroScrollProgress, [0, 1], ['0%', '8%']);

  useEffect(() => {
    document.title = 'Mariana Oliveira Fotografia – Casamentos, Ensaios e Eventos';
  }, []);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'todos') {
      return PORTFOLIO_PHOTOS;
    }
    return PORTFOLIO_PHOTOS.filter((photo) => photo.categoryId === activeCategory);
  }, [activeCategory]);

  // Navegação por teclado no Lightbox (ESC, Seta Esquerda, Seta Direita)
  useEffect(() => {
    if (!lightboxPhoto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxPhoto(null);
      } else if (event.key === 'ArrowRight') {
        const idx = filteredPhotos.findIndex((p) => p.id === lightboxPhoto.id);
        if (idx !== -1 && filteredPhotos.length > 1) {
          setLightboxPhoto(filteredPhotos[(idx + 1) % filteredPhotos.length]);
        }
      } else if (event.key === 'ArrowLeft') {
        const idx = filteredPhotos.findIndex((p) => p.id === lightboxPhoto.id);
        if (idx !== -1 && filteredPhotos.length > 1) {
          setLightboxPhoto(
            filteredPhotos[(idx - 1 + filteredPhotos.length) % filteredPhotos.length],
          );
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxPhoto, filteredPhotos]);

  const handleSelectCategoryFromCard = (categoryId: EventCategoryId) => {
    setActiveCategory(categoryId);
    const galleryEl = document.getElementById('portfolio');
    if (galleryEl) {
      galleryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Olá Mariana! Gostaria de solicitar um orçamento personalizado para meu evento.',
  );

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (!lightboxPhoto || filteredPhotos.length <= 1) return;
    const currentIndex = filteredPhotos.findIndex((p) => p.id === lightboxPhoto.id);
    if (currentIndex === -1) return;
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % filteredPhotos.length
        : (currentIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
    setLightboxPhoto(filteredPhotos[nextIndex]);
  };

  return (
    <main>
      {/* 1. HERO SPLIT */}
      <section
        ref={heroSectionRef}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs font-medium tracking-wider text-[#5C5852]">
              Fotografia Autoral <span aria-hidden="true">·</span> Feira de Santana - BA e Região
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.1] tracking-tight text-[#1A1917] [text-wrap:balance]">
              Histórias reais contadas com luz natural e sensibilidade
            </h1>

            <p className="text-base sm:text-lg text-[#5C5852] leading-relaxed max-w-xl">
              Registro casamentos, ensaios, campanhas sazonais, celebrações em família e
              encontros corporativos com olhar documental, direção leve e edição atemporal.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#FAF8F5] bg-[#2F4538] rounded-lg hover:bg-[#23352A] transition-colors whitespace-nowrap min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4538]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Solicitar orçamento</span>
              </a>

              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#1A1917] hover:text-[#2F4538] transition-colors whitespace-nowrap min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4538]"
              >
                <span>Explorar portfólio</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <figure className="relative w-full overflow-hidden rounded-2xl border border-[#E6E1DA] bg-[#EFEAE2] min-h-[380px] lg:min-h-[540px]">
              <motion.div
                style={shouldReduceMotion ? undefined : { y: heroParallaxY }}
                className="w-full h-[108%] -mt-[4%]"
              >
                <ResilientImage
                  src="/src/assets/images/hero_wedding_light_1797256867608.jpg"
                  alt="Casal caminhando de mãos dadas em jardim iluminado pelo sol de fim de tarde"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-6 text-[#FAF8F5]">
                <p className="font-serif text-lg">Cerimônia no Campo</p>
                <p className="text-xs text-[#FAF8F5]/85">
                  Casamentos <span aria-hidden="true">·</span> Luz natural <span aria-hidden="true">·</span> Feira de Santana - BA
                </p>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Faixa horizontal de credenciais abaixo do split */}
        <RevealOnScroll className="mt-10 pt-8 border-t border-[#E6E1DA] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="font-serif text-3xl text-[#1A1917] tabular-nums">10+ anos</p>
            <p className="text-xs sm:text-sm text-[#5C5852] mt-1">
              De trajetória em fotografia documental
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl text-[#1A1917] tabular-nums">380+ eventos</p>
            <p className="text-xs sm:text-sm text-[#5C5852] mt-1">
              Entre casamentos, ensaios e corporativos
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl text-[#1A1917] tabular-nums">72 horas</p>
            <p className="text-xs sm:text-sm text-[#5C5852] mt-1">
              Prévia digital enviada após o evento
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl text-[#1A1917] tabular-nums">100% nuvem</p>
            <p className="text-xs sm:text-sm text-[#5C5852] mt-1">
              Galeria privada em alta resolução
            </p>
          </div>
        </RevealOnScroll>
      </section>

      {/* 2. SOBRE & ESTILO DE TRABALHO */}
      <section
        id="sobre"
        className="scroll-mt-16 border-t border-[#E6E1DA] bg-[#F2EFE9]/60 py-16 sm:py-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <RevealOnScroll className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#E6E1DA] bg-[#EFEAE2] aspect-[3/4] max-w-md mx-auto lg:max-w-none">
                <ResilientImage
                  src={STUDIO_INFO.photographerPortrait}
                  alt="Retrato da fotógrafa Mariana Oliveira"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.08} className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-wider text-[#5C5852]">
                  Sobre a Fotógrafa
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1917] [text-wrap:balance]">
                  Um olhar calmo para momentos que não se repetem
                </h2>
              </div>

              <p className="text-base text-[#5C5852] leading-relaxed">
                Sou Mariana Oliveira, fotógrafa formada em artes visuais e apaixonada por
                narrativas humanas. Acredito que as melhores imagens nascem quando você se
                sente à vontade para viver o momento sem se preocupar com a câmera.
              </p>

              <p className="text-base text-[#5C5852] leading-relaxed">
                Meu estilo une a espontaneidade da fotografia documental à estética editorial
                de luz suave e cores verdadeiras — evitando filtros passageiros para que suas
                fotos continuem emocionando daqui a vinte anos.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#E6E1DA]">
                <div>
                  <h3 className="font-serif text-lg font-medium text-[#1A1917]">
                    Direção gentil
                  </h3>
                  <p className="text-sm text-[#5C5852] mt-1 leading-relaxed">
                    Orientações simples e naturais, sem poses rígidas ou artificiais.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-lg font-medium text-[#1A1917]">
                    Luz verdadeira
                  </h3>
                  <p className="text-sm text-[#5C5852] mt-1 leading-relaxed">
                    Aproveitamento máximo da luz natural e respeitando a atmosfera do local.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-lg font-medium text-[#1A1917]">
                    Curadoria autoral
                  </h3>
                  <p className="text-sm text-[#5C5852] mt-1 leading-relaxed">
                    Edição individual foto a foto, com entrega em galeria privada e impressões.
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 3. ESPECIALIDADES / TIPOS DE EVENTOS */}
      <section id="especialidades" className="scroll-mt-16 py-16 sm:py-20 border-t border-[#E6E1DA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-medium tracking-wider text-[#5C5852]">
              Especialidades
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1917] [text-wrap:balance]">
              Cobertura sob medida para cada capítulo e ocasião
            </h2>
            <p className="text-base text-[#5C5852] leading-relaxed">
              Conheça os cinco formatos de trabalho do estúdio e selecione uma categoria para
              explorar fotografias correspondentes no portfólio.
            </p>
          </RevealOnScroll>

          <div className="divide-y divide-[#E6E1DA] border-y border-[#E6E1DA]">
            {EVENT_CATEGORIES.map((category, index) => (
              <RevealOnScroll key={category.id} delay={index * 0.05}>
                <article className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-3 flex items-center gap-4">
                  <div className="w-20 h-16 rounded-lg overflow-hidden border border-[#E6E1DA] bg-[#EFEAE2] shrink-0">
                    <ResilientImage
                      src={category.coverImage}
                      alt={category.label}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <span className="text-xs text-[#5C5852] tabular-nums">
                      {category.indexLabel}
                    </span>
                    <h3 className="font-serif text-2xl font-normal text-[#1A1917]">
                      {category.label}
                    </h3>
                  </div>
                </div>

                <div className="md:col-span-6 space-y-1.5">
                  <p className="text-xs font-medium text-[#2F4538]">
                    {category.tagline}
                  </p>
                  <p className="text-sm sm:text-base text-[#5C5852] leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <div className="md:col-span-3 flex md:justify-end">
                  <button
                    type="button"
                    onClick={() => handleSelectCategoryFromCard(category.id)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#1A1917] border border-[#D8D1C7] rounded-lg hover:border-[#2F4538] hover:text-[#2F4538] transition-colors whitespace-nowrap min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4538]"
                  >
                    <span>Ver fotos da categoria</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GALERIA DE PORTFÓLIO */}
      <section
        id="portfolio"
        className="scroll-mt-16 py-16 sm:py-20 border-t border-[#E6E1DA] bg-[#FFFFFF]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-medium tracking-wider text-[#5C5852]">
                Portfólio Selecionado
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1917] [text-wrap:balance]">
                Ensaios e eventos por categoria
              </h2>
            </div>

            {/* Filtros interativos de categoria */}
            <div
              role="tablist"
              aria-label="Filtrar portfólio por categoria"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F2EFE9] rounded-xl border border-[#E6E1DA]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === 'todos'}
                onClick={() => setActiveCategory('todos')}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                  activeCategory === 'todos'
                    ? 'bg-[#2F4538] text-[#FAF8F5]'
                    : 'text-[#5C5852] hover:text-[#1A1917]'
                }`}
              >
                Todos
              </button>
              {EVENT_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                    activeCategory === category.id
                      ? 'bg-[#2F4538] text-[#FAF8F5]'
                      : 'text-[#5C5852] hover:text-[#1A1917]'
                  }`}
                >
                  {category.shortLabel}
                </button>
              ))}
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredPhotos.map((photo, index) => {
              const isWide =
                activeCategory === 'todos' && index === 0 && filteredPhotos.length > 3;

              return (
                <RevealOnScroll
                  key={photo.id}
                  delay={index * 0.05}
                  className={isWide ? 'md:col-span-2 lg:col-span-2' : ''}
                >
                  <article className="group">
                    <button
                      type="button"
                      onClick={() => setLightboxPhoto(photo)}
                      className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4538] rounded-2xl"
                    >
                      <div
                        className={`overflow-hidden rounded-2xl border border-[#E6E1DA] bg-[#EFEAE2] ${
                          isWide ? 'aspect-[16/10]' : 'aspect-[4/3]'
                        }`}
                      >
                        <ResilientImage
                          src={photo.imageUrl}
                          alt={photo.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>

                      <div className="pt-3.5 space-y-1">
                        <h3 className="font-serif text-xl font-medium text-[#1A1917] group-hover:text-[#2F4538] transition-colors">
                          {photo.title}
                        </h3>
                        <p className="text-xs text-[#5C5852] tabular-nums">
                          {photo.categoryLabel} <span aria-hidden="true">·</span>{' '}
                          {photo.location} <span aria-hidden="true">·</span> {photo.year}
                        </p>
                      </div>
                    </button>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CONTATO & FLUXO DE PROPOSTA */}
      <section id="contato" className="scroll-mt-16 py-16 sm:py-20 border-t border-[#E6E1DA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="rounded-2xl border border-[#E6E1DA] bg-[#F2EFE9] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-medium tracking-wider text-[#5C5852]">
                Atendimento & Orçamentos
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1917] [text-wrap:balance]">
                Vamos conversar sobre a sua data
              </h2>
              <p className="text-base text-[#5C5852] leading-relaxed max-w-2xl">
                Após entender o horário, o local e o estilo do seu evento pelo WhatsApp,
                preparo uma página exclusiva de proposta com pacote detalhado, fotos de
                referência e condições de pagamento claras.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#FAF8F5] bg-[#2F4538] rounded-lg hover:bg-[#23352A] transition-colors whitespace-nowrap min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4538]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Chamar no WhatsApp</span>
              </a>

              <Link
                to="/proposta/exemplo-cliente"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-medium text-[#1A1917] border border-[#D8D1C7] bg-[#FAF8F5] rounded-lg hover:border-[#2F4538] transition-colors whitespace-nowrap min-h-[44px]"
              >
                <span>Visualizar exemplo de proposta</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* LIGHTBOX FULLSCREEN (Sem backdrop-blur em elemento fixed) */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 bg-[#141311]/95 flex flex-col justify-between p-4 sm:p-8"
        >
          <div
            className="flex items-center justify-between text-[#FAF8F5]"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="text-xs text-[#FAF8F5]/75 tabular-nums">
                {lightboxPhoto.categoryLabel} <span aria-hidden="true">·</span>{' '}
                {lightboxPhoto.cameraNote}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Fechar visualização"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#272522] text-[#FAF8F5] hover:bg-[#3A3732] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="flex-1 flex items-center justify-center gap-4 my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {filteredPhotos.length > 1 && (
              <button
                type="button"
                onClick={() => navigateLightbox('prev')}
                aria-label="Foto anterior"
                className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#272522] text-[#FAF8F5] hover:bg-[#3A3732] transition-colors shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
            )}

            <div className="max-w-4xl max-h-full flex items-center justify-center overflow-hidden rounded-xl">
              <ResilientImage
                src={lightboxPhoto.imageUrl}
                alt={lightboxPhoto.title}
                loading="eager"
                className="max-h-[72vh] w-auto object-contain rounded-xl"
              />
            </div>

            {filteredPhotos.length > 1 && (
              <button
                type="button"
                onClick={() => navigateLightbox('next')}
                aria-label="Próxima foto"
                className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#272522] text-[#FAF8F5] hover:bg-[#3A3732] transition-colors shrink-0 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[#FAF8F5]"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="font-serif text-xl sm:text-2xl">{lightboxPhoto.title}</h3>
              <p className="text-xs text-[#FAF8F5]/75 tabular-nums">
                {lightboxPhoto.location} <span aria-hidden="true">·</span>{' '}
                {lightboxPhoto.year}
              </p>
            </div>
            <p className="text-xs text-[#FAF8F5]/60">
              Pressione ESC para fechar
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
