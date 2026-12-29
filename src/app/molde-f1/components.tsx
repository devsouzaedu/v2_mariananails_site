"use client";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useCheckoutModal } from './PreCheckoutModal';

// ============================================
// CONFIGURAÇÕES
// ============================================
const CHECKOUT_URL = "https://pay.hubla.com.br/nmyzWHZYUaKMhf5eD3sP";
const TRACKED_PARAMS = [
    'fbclid',
    'gclid',
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_content',
    'utm_term',
    'utm_id',
    'src',
    'sck',
];

// Header de Urgência fixo no topo no estilo editorial da rota /cutilagem
export function UrgencyHeader() {
    const [time, setTime] = useState({ minutes: 14, seconds: 59 });

    useEffect(() => {
        const timer = setInterval(() => {
            setTime((prev) => {
                if (prev.seconds > 0) {
                    return { ...prev, seconds: prev.seconds - 1 };
                } else if (prev.minutes > 0) {
                    return { minutes: prev.minutes - 1, seconds: 59 };
                }
                return { minutes: 14, seconds: 59 };
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const segments = [
        { value: '00', label: 'DIAS' },
        { value: '00', label: 'HORAS' },
        { value: String(time.minutes).padStart(2, '0'), label: 'MIN' },
        { value: String(time.seconds).padStart(2, '0'), label: 'SEG' },
    ];

    return (
        <header className="sticky top-0 z-40 bg-gradient-to-b from-[#B30A0F] to-[#8F060A] text-white py-2 px-3 border-b border-white/15 shadow-lg">
            <div className="max-w-3xl mx-auto flex flex-col items-center justify-center text-center">
                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-white/95 leading-tight mb-1 font-[family-name:var(--font-inter-molde-f1)]">
                    CONDIÇÃO ESPECIAL DA TURMA ATUAL • ENCERRA EM:
                </p>
                <div
                    className="flex items-baseline justify-center tabular-nums"
                    aria-label="Tempo restante da oferta"
                >
                    {segments.map((seg, idx) => (
                        <React.Fragment key={seg.label}>
                            {idx > 0 && (
                                <span
                                    aria-hidden="true"
                                    className="mx-2 sm:mx-3 text-white/75 text-sm sm:text-base font-normal self-center"
                                >
                                    :
                                </span>
                            )}
                            <span className="inline-flex items-baseline">
                                <span className="font-[family-name:var(--font-playfair-molde-f1)] text-xl sm:text-2xl font-bold tracking-tight text-white leading-none">
                                    {seg.value}
                                </span>
                                <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] text-white/90 ml-1 font-[family-name:var(--font-inter-molde-f1)]">
                                    {seg.label}
                                </span>
                            </span>
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </header>
    );
}

// Botão CTA de alto contraste com seta em círculo branco (padrão /cutilagem)
export function CTAButtonWithParams({
    children,
    className = "",
    location = "hero",
}: {
    children: React.ReactNode;
    className?: string;
    location?: string;
}) {
    const [checkoutUrl, setCheckoutUrl] = useState(CHECKOUT_URL);
    const { openCheckoutModal } = useCheckoutModal();

    useEffect(() => {
        const searchParams = new URLSearchParams(window.location.search);
        const paramsToAppend = new URLSearchParams();
        for (const key of TRACKED_PARAMS) {
            const value = searchParams.get(key);
            if (value) {
                paramsToAppend.set(key, value);
            }
        }
        const queryString = paramsToAppend.toString();
        if (queryString) {
            setCheckoutUrl(`${CHECKOUT_URL}${CHECKOUT_URL.includes('?') ? '&' : '?'}${queryString}`);
        }
    }, []);

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        openCheckoutModal(location);
    };

    return (
        <a
            id={`btn-checkout-molde-f1-${location}`}
            href={checkoutUrl}
            onClick={handleClick}
            className={`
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
                font-[family-name:var(--font-inter-molde-f1)]
                ${className}
            `}
        >
            <span className="flex-1 text-center pl-6 sm:pl-8">{children}</span>
            <span
                aria-hidden="true"
                className="w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0 text-[#00994B] shadow-sm transition-transform duration-200 group-hover:translate-x-0.5"
            >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
            </span>
        </a>
    );
}

// ============================================
// DADOS DAS 4 AULAS PRÁTICAS
// ============================================
const MODULES_DATA = [
    {
        id: 1,
        number: "AULA 01",
        src: "/images/escolha_do_molde_f1.png",
        alt: "Aula 01 - Anatomia da Unha e Escolha do Molde F1 Ideal",
        title: "Anatomia da Unha e Escolha do Molde F1 Ideal",
        badge: "BASE TÉCNICA",
        shortDescription: "Como analisar a lâmina natural, selecionar a numeração exata do molde F1 para cada dedo e evitar descolamentos laterais.",
        description: "O ponto de partida para um alongamento simétrico e durável. Você aprende a identificar o formato de cada lâmina natural, medir as paredes laterais e escolher a numeração exata do Molde F1 sem folgas ou aperto.",
        highlights: [
            "Leitura anatômica da lâmina e ponto zero",
            "Escolha exata da numeração do Molde F1 para cada dedo",
            "Adaptação de curvatura para evitar descolamento lateral",
            "Prevenção de infiltrações desde o encaixe inicial",
        ],
    },
    {
        id: 2,
        number: "AULA 02",
        src: "/images/preparacao_da_unha.png",
        alt: "Aula 02 - Preparação Química e Mecânica para Máxima Aderência",
        title: "Preparação Química e Mecânica para Máxima Aderência",
        badge: "ADERÊNCIA TOTAL",
        shortDescription: "Passo a passo de higienização, remoção de oleosidade e aplicação correta dos preparadores para garantir durabilidade sem infiltrações.",
        description: "A durabilidade do alongamento nasce antes do molde tocar a unha. Domine o lixamento mecânico suave, a limpeza da área da cutícula e a ordem exata dos preparadores para máxima fixação.",
        highlights: [
            "Preparação mecânica sem agredir ou afinar a lâmina",
            "Controle de oleosidade e umidade na placa ungueal",
            "Ordem e tempo de ação de desidratador, primer e base",
            "Segurança contra levantamentos precoces e bolhas",
        ],
    },
    {
        id: 3,
        number: "AULA 03",
        src: "/images/molde_f1_aplicacao_quadrada.png",
        alt: "Aula 03 - Acoplagem Rente à Cutícula, Controle de Produto e Apex",
        title: "Acoplagem Rente à Cutícula, Controle de Produto e Apex",
        badge: "ACOPLAGEM PERFEITA",
        shortDescription: "Quantidade exata de produto no molde, encaixe rente à cutícula sem bolhas e construção de estrutura firme sem depender da lixa.",
        description: "Aqui está o segredo do trabalho limpo no Molde F1. Você aprende a dosar o produto na medida certa, construir o ponto de tensão (apex) e fazer a acoplagem rente à cutícula sem escorrer nem deixar degrau.",
        highlights: [
            "Dosagem precisa de produto dentro do Molde F1",
            "Acoplagem rente à cutícula sem formação de bolhas",
            "Construção de ponto de tensão (apex) firme e durável",
            "Alinhamento de curvatura e simetria vista de frente e perfil",
        ],
    },
    {
        id: 4,
        number: "AULA 04",
        src: "/images/molde_f1_aplicacao_amendoada.png",
        alt: "Aula 04 - Desmolde Limpo, Lixamento Mínimo e Acabamento Natural",
        title: "Desmolde Limpo, Lixamento Mínimo e Acabamento Natural",
        badge: "TRABALHO LIMPO",
        shortDescription: "Tempo ideal de cabine, remoção limpa do molde F1, acabamento rente sem degrau e naturalidade que se mantém até a manutenção.",
        description: "Finalize suas unhas com velocidade e sem perder tempo corrigindo excessos na lixa. Aprenda o tempo certo de cabine, a remoção segura do molde e o lixamento técnico mínimo para um acabamento natural impecável.",
        highlights: [
            "Tempo ideal de cabine e remoção limpa do Molde F1",
            "Nivelamento rente na área da cutícula sem degrau",
            "Lixamento técnico mínimo em paredes laterais e ponta",
            "Selamento final para brilho e naturalidade até a manutenção",
        ],
    },
];

// ============================================
// COMPONENTE: ModuleGallery (Client Component)
// ============================================
export function ModuleGallery() {
    const [selectedModule, setSelectedModule] = useState<number | null>(null);

    useEffect(() => {
        if (selectedModule !== null) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [selectedModule]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setSelectedModule(null);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const activeModule = selectedModule !== null ? MODULES_DATA.find((m) => m.id === selectedModule) : null;

    return (
        <>
            {/* Lista vertical de cards de aulas no estilo editorial de /cutilagem */}
            <div className="space-y-4 max-w-2xl mx-auto">
                {MODULES_DATA.map((mod) => (
                    <button
                        key={mod.id}
                        type="button"
                        onClick={() => setSelectedModule(mod.id)}
                        className="group w-full text-left bg-[#1E1712] border border-[#3B2E24] hover:border-[#C9AA8E]/60 rounded-2xl p-4 sm:p-5 transition-all duration-200 flex items-center gap-4 sm:gap-5 shadow-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C9AA8E] focus:ring-offset-2 focus:ring-offset-[#140F0B]"
                        aria-label={`Ver detalhes: ${mod.title}`}
                    >
                        <div className="relative w-[84px] sm:w-[104px] aspect-[4/5] flex-shrink-0 rounded-xl overflow-hidden border border-white/10 shadow-md">
                            <Image
                                src={mod.src}
                                alt={mod.alt}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                loading="lazy"
                                sizes="(max-width: 640px) 84px, 104px"
                            />
                        </div>

                        <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 mb-1">
                                <div className="flex items-center gap-2 min-w-0 flex-wrap">
                                    <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C9AA8E] font-[family-name:var(--font-inter-molde-f1)]">
                                        {mod.number}
                                    </span>
                                    {mod.badge && (
                                        <span className="bg-[#00B85C]/20 border border-[#00B85C]/40 text-[#4ADE80] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                                            {mod.badge}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <h3 className="font-[family-name:var(--font-playfair-molde-f1)] text-lg sm:text-xl font-bold text-[#FAF6F0] group-hover:text-[#D8BFA8] transition-colors leading-snug mb-1.5">
                                {mod.title}
                            </h3>

                            <p className="text-xs sm:text-sm text-[#BFB5AB] leading-relaxed mb-2.5 font-[family-name:var(--font-inter-molde-f1)]">
                                {mod.shortDescription}
                            </p>

                            <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C9AA8E]/90 font-[family-name:var(--font-inter-molde-f1)]">
                                <svg className="w-3.5 h-3.5 text-[#C9AA8E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                                <span>Incluso • Toque para detalhes</span>
                            </div>
                        </div>
                    </button>
                ))}
            </div>

            {/* Modal Fullscreen */}
            {activeModule && (
                <div
                    className="fixed inset-0 z-[9999] flex items-center justify-center animate-modal-fade"
                    onClick={() => setSelectedModule(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label={activeModule.title}
                >
                    <div className="absolute inset-0 bg-black/85 backdrop-blur-md" />

                    <div
                        className="relative z-10 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto rounded-2xl bg-[#1E1712] border border-[#3B2E24] shadow-2xl animate-modal-slide"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setSelectedModule(null)}
                            className="absolute top-3 right-3 z-20 bg-[#140F0B]/85 hover:bg-white/20 text-white rounded-full w-11 h-11 flex items-center justify-center transition-colors cursor-pointer"
                            aria-label="Fechar"
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <div className="relative w-full aspect-[4/3]">
                            <Image
                                src={activeModule.src}
                                alt={activeModule.alt}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 92vw, 512px"
                            />
                            {activeModule.badge && (
                                <div className="absolute top-3 left-3 bg-[#00B85C] text-white text-xs font-extrabold px-3 py-1 rounded-full shadow-lg">
                                    {activeModule.badge}
                                </div>
                            )}
                        </div>

                        <div className="p-5 md:p-6">
                            <h3 className="font-[family-name:var(--font-playfair-molde-f1)] text-2xl font-bold text-[#FAF6F0] mb-3">
                                {activeModule.title}
                            </h3>
                            <p className="text-[#CFC5BB] text-sm md:text-base leading-relaxed mb-5 font-[family-name:var(--font-inter-molde-f1)]">
                                {activeModule.description}
                            </p>

                            <div className="space-y-2.5 mb-5">
                                {activeModule.highlights.map((h, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="w-5 h-5 bg-[#00B85C]/20 rounded-full flex items-center justify-center flex-shrink-0">
                                            <svg className="w-3 h-3 text-[#4ADE80]" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        <span className="text-[#FAF6F0] text-sm font-medium">{h}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="bg-[#00B85C]/10 border border-[#00B85C]/30 rounded-xl py-3 px-4 text-center">
                                <p className="text-[#4ADE80] text-sm font-bold font-[family-name:var(--font-inter-molde-f1)]">
                                    Incluído no curso Arquitetura do Molde F1
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
