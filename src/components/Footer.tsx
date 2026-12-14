import { Link } from 'react-router-dom';
import { Mail, MessageCircle } from 'lucide-react';
import { STUDIO_INFO, buildWhatsAppUrl } from '../config/siteConfig';

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    'Olá Mariana! Gostaria de verificar a disponibilidade de agenda.',
  );

  return (
    <footer className="border-t border-[#E6E1DA] bg-[#F2EFE9] text-[#1A1917]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-[#E6E1DA]">
          <div className="space-y-3">
            <p className="font-serif text-2xl font-medium text-[#1A1917]">
              {STUDIO_INFO.fullName}
            </p>
            <p className="text-sm text-[#5C5852] leading-relaxed max-w-sm">
              Fotografia documental e afetiva com luz natural. Registros atemporais para
              casamentos, famílias, campanhas sazonais e encontros corporativos.
            </p>
            <p className="text-xs text-[#5C5852]">{STUDIO_INFO.coverageArea}</p>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#5C5852]">
              Navegação
            </p>
            <ul className="space-y-2 text-sm text-[#1A1917]">
              <li>
                <Link to="/#sobre" className="hover:underline underline-offset-4">
                  Sobre o Estúdio
                </Link>
              </li>
              <li>
                <Link to="/#especialidades" className="hover:underline underline-offset-4">
                  Tipos de Eventos
                </Link>
              </li>
              <li>
                <Link to="/#portfolio" className="hover:underline underline-offset-4">
                  Galeria de Portfólio
                </Link>
              </li>
              <li>
                <Link
                  to="/proposta/exemplo-cliente"
                  className="hover:underline underline-offset-4 text-[#2F4538] font-medium"
                >
                  Exemplo de Proposta Online
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#5C5852]">
              Contato Direto
            </p>
            <div className="space-y-2.5 text-sm">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#1A1917] hover:text-[#2F4538] transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{STUDIO_INFO.whatsappDisplay}</span>
              </a>
              <div>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="inline-flex items-center gap-2 text-[#5C5852] hover:text-[#1A1917] transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{STUDIO_INFO.email}</span>
                </a>
              </div>
              <div>
                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#5C5852] hover:text-[#1A1917] transition-colors"
                >
                  <img
                    src={STUDIO_INFO.photographerPortrait}
                    alt="Mariana Oliveira no Instagram"
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-full object-cover object-top border border-[#D8D1C7] shrink-0"
                  />
                  <span>{STUDIO_INFO.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5C5852]">
          <p>
            © {new Date().getFullYear()} {STUDIO_INFO.fullName}. Todos os direitos reservados.
          </p>
          <p>{STUDIO_INFO.city}</p>
        </div>
      </div>
    </footer>
  );
}
