import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Check,
  MapPin,
  MessageCircle,
  MessageSquare,
} from 'lucide-react';
import {
  ProposalLookupResult,
  fetchProposalBySlug,
  resolveCategoryFromProposal,
} from '../services/proposalsService';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { ResilientImage } from '../components/ResilientImage';
import { RevealOnScroll } from '../components/RevealOnScroll';

export function ProposalPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<ProposalLookupResult | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    let active = true;
    setLoading(true);

    fetchProposalBySlug(slug).then((lookup) => {
      if (!active) return;
      setResult(lookup);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [slug]);

  const matchedCategory = useMemo(() => {
    if (result?.status === 'found') {
      return resolveCategoryFromProposal(result.proposal.categoria);
    }
    return null;
  }, [result]);

  useEffect(() => {
    if (result?.status === 'found') {
      document.title = `${result.proposal.cliente} · Proposta | Mariana Oliveira Fotografia`;
    } else if (result?.status === 'not_found') {
      document.title = 'Proposta não encontrada | Mariana Oliveira Fotografia';
    } else {
      document.title = 'Carregando proposta | Mariana Oliveira Fotografia';
    }
  }, [result]);

  if (loading) {
    return (
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="animate-pulse space-y-8">
          <div className="h-4 w-48 bg-[#E6E1DA] rounded" />
          <div className="h-12 w-3/4 bg-[#E6E1DA] rounded" />
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 py-6 border-y border-[#E6E1DA]">
            <div className="h-14 bg-[#EFEAE2] rounded-lg" />
            <div className="h-14 bg-[#EFEAE2] rounded-lg" />
            <div className="h-14 bg-[#EFEAE2] rounded-lg" />
            <div className="h-14 bg-[#EFEAE2] rounded-lg" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="h-64 bg-[#EFEAE2] rounded-2xl" />
            <div className="h-64 bg-[#EFEAE2] rounded-2xl" />
          </div>
        </div>
      </main>
    );
  }

  if (!result || result.status === 'not_found' || result.status === 'error') {
    const fallbackWhatsApp = buildWhatsAppUrl(
      `Olá Mariana! Acessei o link de proposta "${slug}", mas ele não foi localizado ou expirou. Poderia me enviar o orçamento atualizado?`,
    );

    return (
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="rounded-2xl border border-[#E6E1DA] bg-[#FFFFFF] p-8 sm:p-12 text-center space-y-6">
          <p className="text-xs font-medium tracking-wider text-[#5C5852]">
            Proposta Individual <span aria-hidden="true">·</span> Ref. {slug || 'não informada'}
          </p>

          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1917] [text-wrap:balance]">
            Este link de proposta não foi localizado ou já expirou
          </h1>

          <p className="text-base text-[#5C5852] leading-relaxed max-w-xl mx-auto">
            {result?.status === 'error'
              ? 'Houve uma instabilidade temporária ao consultar a planilha de orçamentos. Por favor, tente atualizar a página ou fale diretamente comigo pelo WhatsApp.'
              : 'Verifique se o endereço foi digitado corretamente ou entre em contato para que eu gere uma nova versão atualizada com a disponibilidade da sua data.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={fallbackWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 py-3.5 text-sm font-semibold text-[#FAF8F5] bg-[#2F4538] rounded-lg hover:bg-[#23352A] transition-colors whitespace-nowrap min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Falar no WhatsApp</span>
            </a>

            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 text-sm font-medium text-[#1A1917] border border-[#D8D1C7] rounded-lg hover:border-[#2F4538] transition-colors whitespace-nowrap min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Voltar ao site principal</span>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const { proposal } = result;
  const categoryInfo = matchedCategory!;

  const approvalMessage = [
    `Olá Mariana! Gostaria de *aprovar o orçamento* da proposta abaixo:`,
    ``,
    `• Cliente: ${proposal.cliente}`,
    `• Evento: ${proposal.categoria}`,
    `• Data: ${proposal.data}`,
    `• Pacote: ${proposal.tituloPacote}`,
    `• Valor: ${proposal.valor}`,
    `• Código da proposta: ${proposal.slug}`,
    ``,
    `Podemos seguir com os próximos passos e a reserva da data?`,
  ].join('\n');

  const questionMessage = `Olá Mariana! Estou analisando a proposta "${proposal.slug}" para ${proposal.cliente} (${proposal.categoria}) e gostaria de tirar uma dúvida rápida.`;

  return (
    <main className="pb-16 sm:pb-24">
      {/* 1. CABEÇALHO EDITORIAL DA PROPOSTA */}
      <section className="border-b border-[#E6E1DA] bg-[#FFFFFF]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pt-10 sm:pb-12 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#5C5852] hover:text-[#1A1917] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Voltar ao portfólio</span>
            </Link>

            <p className="text-xs text-[#5C5852] tabular-nums">
              Proposta Individual <span aria-hidden="true">·</span> Ref. {proposal.slug}
            </p>
          </div>

          <div className="space-y-3 max-w-3xl">
            <p className="text-xs font-medium tracking-wider text-[#2F4538]">
              Preparada especialmente para {proposal.cliente}
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-normal leading-[1.12] tracking-tight text-[#1A1917] [text-wrap:balance]">
              {proposal.tituloPacote}
            </h1>
            {proposal.validade && (
              <p className="text-xs text-[#5C5852]">{proposal.validade}</p>
            )}
          </div>

          {/* Ficha técnica do evento (4 colunas, sem pills) */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6 border-t border-[#E6E1DA]">
            <div>
              <dt className="text-xs text-[#5C5852]">Cliente</dt>
              <dd className="mt-1 text-base font-medium text-[#1A1917]">
                {proposal.cliente}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5C5852]">Categoria</dt>
              <dd className="mt-1 text-base font-medium text-[#1A1917]">
                {proposal.categoria}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5C5852] inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Data do evento</span>
              </dt>
              <dd className="mt-1 text-base font-medium text-[#1A1917] tabular-nums">
                {proposal.data}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5C5852] inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Local</span>
              </dt>
              <dd className="mt-1 text-base font-medium text-[#1A1917]">
                {proposal.local}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 2. REFERÊNCIAS VISUAIS & ABORDAGEM AUTOMÁTICA DA CATEGORIA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        <RevealOnScroll className="space-y-2 mb-6">
          <p className="text-xs font-medium tracking-wider text-[#5C5852]">
            Estilo & Referências <span aria-hidden="true">·</span> {categoryInfo.label}
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1917]">
            Como conduzimos a fotografia para {categoryInfo.label.toLowerCase()}
          </h2>
          <p className="text-sm sm:text-base text-[#5C5852] leading-relaxed max-w-3xl">
            {categoryInfo.proposalApproach}
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categoryInfo.referenceImages.map((img, idx) => (
            <RevealOnScroll key={`${categoryInfo.id}-ref-${idx}`} delay={idx * 0.08}>
              <figure className="overflow-hidden rounded-2xl border border-[#E6E1DA] bg-[#FFFFFF]">
                <div className="aspect-[4/3] bg-[#EFEAE2]">
                  <ResilientImage
                    src={img.url}
                    alt={img.caption}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs text-[#5C5852] border-t border-[#E6E1DA]">
                  {img.caption}
                </figcaption>
              </figure>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* 3. ITENS INCLUSOS, INVESTIMENTO & APROVAÇÃO */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
        <RevealOnScroll className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Coluna Esquerda: Itens Inclusos + Observações */}
          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-2xl border border-[#E6E1DA] bg-[#FFFFFF] p-6 sm:p-8 space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-medium tracking-wider text-[#5C5852]">
                  Escopo do Pacote
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1917]">
                  O que está incluso
                </h2>
              </div>

              {proposal.itensInclusos.length > 0 ? (
                <ul className="divide-y divide-[#E6E1DA]">
                  {proposal.itensInclusos.map((item, idx) => (
                    <li
                      key={`item-${idx}`}
                      className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3 text-sm sm:text-base text-[#1A1917] leading-relaxed"
                    >
                      <span className="mt-1 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#EFEAE2] text-[#2F4538] shrink-0">
                        <Check className="w-3.5 h-3.5" strokeWidth={2.2} aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[#5C5852]">
                  Cobertura fotográfica personalizada conforme alinhado em atendimento.
                </p>
              )}
            </div>

            {proposal.observacoes && (
              <div className="rounded-2xl border border-[#E6E1DA] bg-[#F2EFE9] p-6 sm:p-7 space-y-2">
                <h3 className="font-serif text-xl font-medium text-[#1A1917]">
                  Observações importantes
                </h3>
                <p className="text-sm sm:text-base text-[#5C5852] leading-relaxed">
                  {proposal.observacoes}
                </p>
              </div>
            )}
          </div>

          {/* Coluna Direita: Investimento & Botão de Aprovação */}
          <aside className="lg:col-span-5 rounded-2xl border border-[#E6E1DA] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
            <div className="space-y-1 pb-5 border-b border-[#E6E1DA]">
              <p className="text-xs font-medium tracking-wider text-[#5C5852]">
                Investimento Total
              </p>
              <p className="font-serif text-4xl sm:text-5xl font-normal text-[#1A1917] tabular-nums">
                {proposal.valor}
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-semibold tracking-wider text-[#5C5852]">
                Condições de Pagamento
              </h3>
              <p className="text-sm sm:text-base text-[#1A1917] leading-relaxed">
                {proposal.condicoesPagamento}
              </p>
            </div>

            <div className="pt-2 space-y-3">
              <a
                href={buildWhatsAppUrl(approvalMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full px-6 py-4 text-sm font-semibold text-[#FAF8F5] bg-[#2F4538] rounded-xl hover:bg-[#23352A] transition-colors min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4538]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Aprovar Orçamento no WhatsApp</span>
              </a>

              <a
                href={buildWhatsAppUrl(questionMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full px-5 py-3 text-xs font-medium text-[#1A1917] border border-[#D8D1C7] rounded-xl hover:border-[#2F4538] transition-colors min-h-[44px]"
              >
                <MessageSquare className="w-3.5 h-3.5 shrink-0 text-[#5C5852]" aria-hidden="true" />
                <span>Ajustar pacote ou tirar dúvida</span>
              </a>
            </div>

            <p className="text-xs text-[#5C5852] leading-relaxed pt-2 border-t border-[#E6E1DA]">
              Ao clicar em aprovar, você será direcionado ao WhatsApp com os dados desta
              proposta preenchidos para formalizarmos o contrato e a reserva da data.
            </p>
          </aside>
        </RevealOnScroll>
      </section>
    </main>
  );
}
