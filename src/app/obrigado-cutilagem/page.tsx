import React from 'react';

// ============================================
// CONFIGURAÇÕES
// ============================================
const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/C4OEbYEh5e3ENVB70cu7v6";
const WHATSAPP_SUPORTE_URL = "https://wa.me/5511944598264";

const WhatsAppIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.019-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
);

const CheckBadgeIcon = () => (
    <svg className="w-3.5 h-3.5 text-[#4ADE80] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
);

const WhatsAppCTAButton = ({
    id,
    children,
}: {
    id: string;
    children: React.ReactNode;
}) => (
    <a
        id={id}
        href={WHATSAPP_GROUP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="
            group relative flex items-center justify-between gap-3 w-full min-h-[56px]
            bg-gradient-to-b from-[#00C863] to-[#00994B]
            hover:from-[#00D66B] hover:to-[#00A853]
            active:scale-[0.99]
            text-white hover:text-white font-extrabold text-[13px] sm:text-[15px]
            py-3.5 px-5 sm:px-7 rounded-xl
            border-t border-[#5EEAD4]/40
            shadow-[0_10px_28px_rgba(0,184,92,0.32)]
            transition-all duration-200
            uppercase tracking-[0.06em] leading-tight
            font-[family-name:var(--font-inter-cutilagem)]
        "
    >
        <span className="flex-1 text-center pl-6 sm:pl-8">{children}</span>
        <span
            aria-hidden="true"
            className="w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0 text-[#00994B] shadow-sm transition-transform duration-200 group-hover:translate-x-0.5"
        >
            <WhatsAppIcon className="w-4 h-4" />
        </span>
    </a>
);

export default function ObrigadoCutilagemPage() {
    return (
        <div className="min-h-screen overflow-x-hidden bg-[#140F0B] text-[#FAF6F0] font-[family-name:var(--font-inter-cutilagem)]">
            <link
                rel="preload"
                as="image"
                href="/images/mca/mariana-hero.avif"
                type="image/avif"
                fetchPriority="high"
            />

            {/* ========== BARRA SUPERIOR DE CONFIRMAÇÃO ========== */}
            <header className="sticky top-0 z-40 bg-[#1C1510]/95 backdrop-blur-md border-b border-[#3B2E24] py-3 px-4">
                <div className="max-w-3xl mx-auto flex items-center justify-center gap-2 text-center">
                    <span className="w-5 h-5 rounded-full bg-[#00B85C]/15 border border-[#00B85C]/40 flex items-center justify-center flex-shrink-0">
                        <CheckBadgeIcon />
                    </span>
                    <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#EAE0D5]">
                        INSCRIÇÃO CONFIRMADA • MANUAL DE CUTILAGEM AVANÇADA
                    </p>
                </div>
            </header>

            {/* ========== HERO EDITORIAL CENTRALIZADO (MESMO PADRÃO /cutilagem) ========== */}
            <section className="relative overflow-hidden bg-[#140F0B] px-5 pt-4 pb-12 sm:pt-8 sm:pb-16">
                {/* Brilho ambiente quente e arcos decorativos */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[420px] bg-[radial-gradient(circle_at_center,rgba(196,154,116,0.22)_0%,rgba(20,15,11,0)_70%)]"
                />
                <svg
                    aria-hidden="true"
                    viewBox="0 0 600 400"
                    className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 w-[480px] sm:w-[620px] h-auto text-[#C9AA8E]/20"
                    fill="none"
                >
                    <path
                        d="M70 320C120 130 330 40 530 105"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    />
                    <path
                        d="M120 345C205 165 395 110 565 185"
                        stroke="currentColor"
                        strokeWidth="1"
                    />
                </svg>

                <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center text-center">
                    {/* Retrato Centralizado com fade suave na base */}
                    <div className="relative w-[220px] sm:w-[260px] mx-auto">
                        <picture>
                            <source srcSet="/images/mca/mariana-hero.avif" type="image/avif" />
                            <img
                                src="/images/mca/mariana-hero.webp"
                                alt="Mariana Nails - Especialista em Cutilagem Avançada"
                                width={640}
                                height={640}
                                fetchPriority="high"
                                decoding="sync"
                                className="relative z-10 w-full h-auto object-contain mx-auto"
                            />
                        </picture>
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-28 z-20 bg-gradient-to-t from-[#140F0B] via-[#140F0B]/85 to-transparent"
                        />
                    </div>

                    {/* Pill Badge sobre a transição do retrato */}
                    <div className="-mt-7 relative z-30 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1C1510]/90 border border-[#564436] backdrop-blur-sm shadow-md">
                        <CheckBadgeIcon />
                        <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EAE0D5]">
                            PARABÉNS, MEU AMOR • ACESSO LIBERADO
                        </span>
                    </div>

                    {/* Título Principal em Playfair Display */}
                    <h1 className="font-[family-name:var(--font-playfair-cutilagem)] text-[32px] leading-[1.12] sm:text-[42px] md:text-[46px] md:leading-[1.1] font-semibold text-[#FAF6F0] mt-5 mb-4 tracking-[-0.01em]">
                        Seu acesso foi{" "}
                        <span className="italic font-medium text-[#C9AA8E]">confirmado.</span>
                        <br />
                        Agora entre no{" "}
                        <span className="italic font-medium text-[#C9AA8E]">grupo VIP.</span>
                    </h1>

                    {/* Subtítulo Editorial */}
                    <p className="text-sm sm:text-base text-[#CFC5BB] leading-relaxed max-w-md mx-auto mb-6">
                        O acesso ao <strong className="text-[#FAF6F0] font-semibold">Manual de Cutilagem Avançada</strong> já foi enviado para o seu e-mail. Além disso, você foi selecionada para participar gratuitamente do meu{" "}
                        <strong className="text-[#FAF6F0] font-semibold">grupo exclusivo no WhatsApp</strong>.
                    </p>

                    {/* CTA Principal WhatsApp */}
                    <div className="w-full max-w-md mx-auto">
                        <WhatsAppCTAButton id="btn-whatsapp-grupo-hero">
                            ENTRAR NO GRUPO DO WHATSAPP
                        </WhatsAppCTAButton>
                        <p className="text-[11px] sm:text-xs text-[#9D9287] mt-3">
                            Acesso 100% gratuito • Conteúdos semanais direto no seu celular
                        </p>
                    </div>
                </div>
            </section>

            {/* ========== SEÇÃO CLARA ARREDONDADA: DIÁRIO DE UMA NAIL DESIGNER ========== */}
            <section className="relative overflow-hidden bg-[#EFE5DA] text-[#1A1410] rounded-t-[28px] sm:rounded-t-[36px] py-12 sm:py-16 px-5">
                {/* Marca d'água sutil em curvas */}
                <svg
                    aria-hidden="true"
                    viewBox="0 0 600 600"
                    className="pointer-events-none absolute -left-24 top-10 w-[420px] h-auto text-[#E2D4C5]"
                    fill="none"
                >
                    <path
                        d="M40 480C120 220 340 80 560 120"
                        stroke="currentColor"
                        strokeWidth="2"
                    />
                    <path
                        d="M90 540C200 280 410 180 590 250"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    />
                </svg>

                <div className="relative z-10 max-w-xl mx-auto">
                    <div className="text-center mb-8">
                        <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7B6554]">
                            — CONTEÚDO EXCLUSIVO NO WHATSAPP
                        </p>

                        <h2 className="font-[family-name:var(--font-playfair-cutilagem)] text-3xl sm:text-4xl font-semibold leading-[1.14] text-[#1A1410] mt-3 mb-4">
                            O meu{" "}
                            <span className="italic font-medium text-[#9E7B5F]">
                                diário de uma nail designer
                            </span>
                        </h2>

                        <p className="text-[#4E4239] text-sm sm:text-base leading-relaxed">
                            Um espaço reservado onde compartilho{" "}
                            <strong className="text-[#1A1410] font-semibold">semanalmente</strong> conteúdos gratuitos e práticos para você evoluir na mesa e na sua carreira:
                        </p>
                    </div>

                    {/* Lista de benefícios no padrão editorial claro */}
                    <div className="space-y-3 mb-8">
                        <div className="flex items-start gap-3.5 bg-[#F8F3ED] border border-[#E2D5C8] rounded-2xl p-4 sm:p-5 shadow-sm">
                            <span className="w-7 h-7 rounded-full bg-[#00B85C]/15 border border-[#00B85C]/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <CheckBadgeIcon />
                            </span>
                            <div>
                                <p className="font-semibold text-[#1A1410] text-sm sm:text-base">
                                    Técnicas de alongamento, acabamento e decoração
                                </p>
                                <p className="text-[#5C4E44] text-xs sm:text-sm mt-0.5 leading-relaxed">
                                    Detalhes práticos do dia a dia para deixar seu trabalho cada vez mais limpo e rápido.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3.5 bg-[#F8F3ED] border border-[#E2D5C8] rounded-2xl p-4 sm:p-5 shadow-sm">
                            <span className="w-7 h-7 rounded-full bg-[#00B85C]/15 border border-[#00B85C]/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <CheckBadgeIcon />
                            </span>
                            <div>
                                <p className="font-semibold text-[#1A1410] text-sm sm:text-base">
                                    Posicionamento, Redes Sociais e Captação de Clientes
                                </p>
                                <p className="text-[#5C4E44] text-xs sm:text-sm mt-0.5 leading-relaxed">
                                    Como atrair clientes que valorizam o seu serviço e pagam o preço justo.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3.5 bg-[#F8F3ED] border border-[#E2D5C8] rounded-2xl p-4 sm:p-5 shadow-sm">
                            <span className="w-7 h-7 rounded-full bg-[#00B85C]/15 border border-[#00B85C]/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <CheckBadgeIcon />
                            </span>
                            <div>
                                <p className="font-semibold text-[#1A1410] text-sm sm:text-base">
                                    Atendimento, Fidelização e Gestão Financeira
                                </p>
                                <p className="text-[#5C4E44] text-xs sm:text-sm mt-0.5 leading-relaxed">
                                    Bastidores de quem vive da profissão com agenda cheia e lucro real.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Card CTA Final Elevado (Estilo /cutilagem) */}
                    <div className="relative overflow-hidden bg-[#F8F3ED] border border-[#E2D5C8] rounded-3xl p-7 sm:p-9 text-center shadow-sm">
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 400 320"
                            className="pointer-events-none absolute -top-6 -left-10 w-[340px] h-auto text-[#EAE0D5]"
                            fill="none"
                        >
                            <path
                                d="M20 260C80 120 230 30 380 70"
                                stroke="currentColor"
                                strokeWidth="2"
                            />
                        </svg>

                        <div className="relative z-10">
                            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7B6554] mb-2">
                                TUDO SEM PAGAR NADA A MAIS
                            </p>

                            <h3 className="font-[family-name:var(--font-playfair-cutilagem)] text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#1A1410] mb-3">
                                Quer acompanhar meu{" "}
                                <span className="italic font-medium text-[#9E7B5F]">
                                    diário de Nail Designer?
                                </span>
                            </h3>

                            <p className="text-sm text-[#5C4E44] leading-relaxed mb-6">
                                Toque no botão abaixo para entrar agora no grupo fechado do WhatsApp e não perder os próximos envios.
                            </p>

                            <WhatsAppCTAButton id="btn-whatsapp-grupo-footer">
                                CLIQUE AQUI PARA ENTRAR NO GRUPO
                            </WhatsAppCTAButton>

                            <p className="text-[11px] text-[#6E5F53] mt-3">
                                Grupo exclusivo para alunas • Acesso gratuito pelo WhatsApp
                            </p>
                        </div>
                    </div>

                    {/* Footer Editorial Minimalista (Mesmo padrão /cutilagem) */}
                    <footer className="max-w-md mx-auto mt-10 text-center">
                        <p className="font-[family-name:var(--font-playfair-cutilagem)] text-2xl font-semibold text-[#1A1410] leading-tight">
                            <span className="text-xs uppercase tracking-[0.2em] block font-medium text-[#6E5F53] mb-0.5">
                                O Manual de
                            </span>
                            <span className="italic">Cutilagem Avançada</span>
                        </p>

                        <p className="text-[#6E5F53] text-xs mt-4 mb-3">
                            © {new Date().getFullYear()} Mariana Nails. Todos os direitos reservados.
                        </p>

                        <div className="flex flex-wrap justify-center items-center gap-2 text-xs text-[#6E5F53]">
                            <a href="#" className="py-1.5 px-2 text-[#6E5F53] hover:text-[#1A1410]">Termos de Uso</a>
                            <span aria-hidden="true">•</span>
                            <a href="#" className="py-1.5 px-2 text-[#6E5F53] hover:text-[#1A1410]">Política de Privacidade</a>
                            <span aria-hidden="true">•</span>
                            <a
                                id="btn-whatsapp-suporte-mca"
                                href={WHATSAPP_SUPORTE_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="py-1.5 px-2 text-[#6E5F53] hover:text-[#1A1410]"
                            >
                                Suporte via WhatsApp
                            </a>
                        </div>
                    </footer>
                </div>
            </section>
        </div>
    );
}
