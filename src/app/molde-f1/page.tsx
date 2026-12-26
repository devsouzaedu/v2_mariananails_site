import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { UrgencyHeader, CTAButtonWithParams, ModuleGallery } from './components';

const CANONICAL_URL = 'https://www.mariananails.com.br/molde-f1';
const CHECKOUT_URL = 'https://pay.hubla.com.br/nmyzWHZYUaKMhf5eD3sP';

// Check Item com SVG inline no tema editorial escuro
const CheckItem = ({ children }: { children: React.ReactNode }) => (
    <li className="flex items-start gap-3 text-[#EAE0D5] text-sm sm:text-base font-[family-name:var(--font-inter-molde-f1)] leading-relaxed">
        <span className="w-5 h-5 rounded-full bg-[#00B85C]/15 border border-[#00B85C]/35 flex items-center justify-center mt-0.5 flex-shrink-0">
            <svg className="w-3 h-3 text-[#4ADE80]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
        </span>
        <span>{children}</span>
    </li>
);

const ShieldIcon = () => (
    <svg className="w-5 h-5 text-[#4ADE80] flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2L3 7v5c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5zm-1 15l-4-4 1.41-1.41L11 14.17l6.59-6.59L19 9l-8 8z" />
    </svg>
);

const FAQS = [
    {
        pergunta: 'O que está incluído no curso Arquitetura do Molde F1?',
        resposta:
            'O curso Arquitetura do Molde F1 da Mariana Nails inclui 4 aulas práticas completas e objetivas em vídeo, além de 1 e-book bônus exclusivo para consulta rápida em mesa.',
    },
    {
        pergunta: 'O curso Arquitetura do Molde F1 é online? Como recebo o acesso?',
        resposta:
            'Sim, o curso é 100% online. Logo após a confirmação do pagamento pela Hubla, você recebe acesso imediato no seu e-mail e WhatsApp para assistir às 4 aulas práticas e baixar o e-book bônus.',
    },
    {
        pergunta: 'Para quem o curso Arquitetura do Molde F1 é indicado?',
        resposta:
            'É indicado tanto para nail designers iniciantes que desejam aprender a técnica do Molde F1 com base arquitetônica correta quanto para profissionais que já atendem e querem eliminar degraus na cutícula, bolhas e descolamentos.',
    },
    {
        pergunta: 'Quem é a instrutora do curso?',
        resposta:
            'A instrutora é Mariana Nails, instrutora Master especialista em nail design, fibra de vidro, Molde F1, Molde Russo e cutilagem avançada, com mais de 8 anos de prática e mais de 500 alunas formadas.',
    },
];

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Course',
            '@id': `${CANONICAL_URL}#course`,
            name: 'Arquitetura do Molde F1',
            description:
                'Curso online prático de alongamento de unhas com técnica de Arquitetura no Molde F1 ministrado por Mariana Nails. Composto por 4 aulas práticas passo a passo e 1 e-book bônus.',
            url: CANONICAL_URL,
            inLanguage: 'pt-BR',
            courseMode: 'online',
            educationalLevel: 'Iniciante a Avançado',
            teaches: [
                'Escolha e adaptação do Molde F1',
                'Preparação da lâmina natural',
                'Arquitetura de unhas, ponto de tensão (apex) e curvatura',
                'Controle de produto e acabamento sem degrau na área da cutícula',
            ],
            provider: {
                '@type': 'Organization',
                name: 'Mariana Nails',
                url: 'https://www.mariananails.com.br',
                sameAs: ['https://www.instagram.com/mariananails'],
            },
            instructor: {
                '@type': 'Person',
                name: 'Mariana Nails',
                jobTitle: 'Instrutora Master de Nail Design',
                url: 'https://www.mariananails.com.br',
            },
            hasCourseInstance: {
                '@type': 'CourseInstance',
                courseMode: 'online',
                courseWorkload: '4 aulas práticas + 1 e-book bônus',
            },
            offers: {
                '@type': 'Offer',
                url: CHECKOUT_URL,
                availability: 'https://schema.org/InStock',
                priceCurrency: 'BRL',
                category: 'Curso Online de Nail Design',
            },
        },
        {
            '@type': 'FAQPage',
            '@id': `${CANONICAL_URL}#faq`,
            mainEntity: FAQS.map((item) => ({
                '@type': 'Question',
                name: item.pergunta,
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: item.resposta,
                },
            })),
        },
    ],
};

// ============================================
// PÁGINA PRINCIPAL (Server Component)
// ============================================
export default function MoldeF1Page() {
    return (
        <div className="min-h-screen overflow-x-hidden bg-[#140F0B] text-[#FAF6F0] font-[family-name:var(--font-inter-molde-f1)]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <link
                rel="preload"
                as="image"
                href="/images/mca/mariana-hero.avif"
                type="image/avif"
                fetchPriority="high"
            />

            {/* ========== HEADER URGÊNCIA STICKY ========== */}
            <UrgencyHeader />

            {/* ========== HERO EDITORIAL CENTRALIZADO ========== */}
            <section className="relative overflow-hidden bg-[#140F0B] px-5 pt-3 pb-12 sm:pt-6 sm:pb-16">
                {/* Brilho ambiente quente e arcos decorativos sutis atrás do retrato */}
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
                    <div className="relative w-[248px] sm:w-[290px] md:w-[320px] mx-auto">
                        <picture>
                            <source srcSet="/images/mca/mariana-hero.avif" type="image/avif" />
                            <img
                                src="/images/mca/mariana-hero.webp"
                                alt="Mariana Nails - Especialista em Arquitetura do Molde F1"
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
                        <svg className="w-3.5 h-3.5 text-[#C9AA8E] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                            <circle cx="12" cy="12" r="9" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
                        </svg>
                        <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EAE0D5] font-[family-name:var(--font-inter-molde-f1)]">
                            CURSO ONLINE • 4 AULAS PRÁTICAS + 1 E-BOOK BÔNUS
                        </span>
                    </div>

                    {/* Título Principal em Playfair Display */}
                    <h1 className="font-[family-name:var(--font-playfair-molde-f1)] text-[32px] leading-[1.12] sm:text-[42px] md:text-[46px] md:leading-[1.1] font-semibold text-[#FAF6F0] mt-5 mb-4 tracking-[-0.01em]">
                        Domine a{" "}
                        <span className="italic font-medium text-[#C9AA8E]">Arquitetura</span>
                        <br />
                        do <span className="italic font-medium text-[#C9AA8E]">Molde F1</span> com acabamento de{" "}
                        <span className="italic font-medium text-[#C9AA8E]">salão.</span>
                    </h1>

                    {/* Subtítulo Editorial */}
                    <p className="text-sm sm:text-base text-[#CFC5BB] leading-relaxed max-w-md mx-auto mb-6 font-[family-name:var(--font-inter-molde-f1)]">
                        Aprenda o passo a passo completo em{" "}
                        <strong className="text-[#FAF6F0] font-semibold">4 aulas práticas + 1 e-book bônus</strong>{" "}
                        para construir alongamentos com curvatura simétrica, apex perfeito, zero bolhas e sem degrau na área da cutícula.
                    </p>

                    {/* CTA Principal */}
                    <div className="w-full max-w-md mx-auto">
                        <CTAButtonWithParams location="hero">
                            QUERO DOMINAR O MOLDE F1
                        </CTAButtonWithParams>
                        <p className="text-[11px] sm:text-xs text-[#9D9287] mt-3 font-[family-name:var(--font-inter-molde-f1)]">
                            Pagamento seguro pela Hubla • Acesso imediato às 4 aulas práticas + e-book bônus
                        </p>
                    </div>
                </div>
            </section>

            {/* ========== SEÇÃO CLARA ARREDONDADA: DOR + PROVA VISUAL + RESULTADOS ========== */}
            <section
                className="relative overflow-hidden bg-[#EFE5DA] text-[#1A1410] rounded-t-[28px] sm:rounded-t-[36px] py-14 sm:py-16 px-5"
                style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 1800px' }}
            >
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

                <div className="relative z-10 max-w-4xl mx-auto">
                    {/* Dor / Problema + Prova Visual */}
                    <div className="max-w-xl mx-auto text-center">
                        <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7B6554] font-[family-name:var(--font-inter-molde-f1)]">
                            — ESTRUTURA &amp; PRECISÃO
                        </p>

                        <h2 className="font-[family-name:var(--font-playfair-molde-f1)] text-3xl sm:text-4xl font-semibold leading-[1.14] text-[#1A1410] mt-3 mb-4">
                            Se errar na arquitetura do Molde F1,{" "}
                            <span className="italic font-medium text-[#9E7B5F]">
                                a unha descola e perde simetria.
                            </span>
                        </h2>

                        <p className="text-[#4E4239] text-sm sm:text-base leading-relaxed font-[family-name:var(--font-inter-molde-f1)]">
                            Quando o molde é escolhido no tamanho errado ou o controle de produto falha, sobra degrau na cutícula,
                            aparecem bolhas e você perde horas lixando para tentar corrigir o formato na mesa.
                        </p>

                        {/* Card com Foto de Resultado + Overlay Editorial */}
                        <div className="relative max-w-sm mx-auto mt-7 rounded-2xl overflow-hidden border border-[#D8C8B8] shadow-xl">
                            <Image
                                src="/images/unhas_mariananails_barueri (5).webp"
                                alt="Resultado de alongamento com Arquitetura do Molde F1 por Mariana Nails"
                                width={480}
                                height={600}
                                className="w-full aspect-[4/5] object-cover"
                                loading="lazy"
                                sizes="(max-width: 768px) 340px, 384px"
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#140F0B]/95 via-[#140F0B]/60 to-transparent p-5 text-left">
                                <p className="font-[family-name:var(--font-playfair-molde-f1)] italic text-3xl sm:text-4xl font-medium text-[#FAF6F0] leading-none mb-1.5">
                                    Curvatura &amp; simetria
                                </p>
                                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#D8BFA8] font-[family-name:var(--font-inter-molde-f1)]">
                                    ZERO DEGRAU • ACABAMENTO DE ALTO PADRÃO
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Comparativo Técnico + Feedbacks das Alunas */}
                    <div className="mt-14 pt-12 border-t border-[#DFD1C2]">
                        <div className="max-w-3xl mx-auto mb-14">
                            <div className="text-center mb-7">
                                <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7B6554] font-[family-name:var(--font-inter-molde-f1)]">
                                    — NA PRÁTICA DA MESA
                                </p>
                                <h2 className="font-[family-name:var(--font-playfair-molde-f1)] text-2xl sm:text-3xl font-semibold leading-[1.15] text-[#1A1410] mt-2.5">
                                    O que muda na sua rotina com a{" "}
                                    <span className="italic font-medium text-[#9E7B5F]">Arquitetura do Molde F1</span>
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="rounded-2xl bg-[#F8F3ED] border border-[#DFD1C2] p-5 sm:p-6 text-left">
                                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9F1239] mb-3 font-[family-name:var(--font-inter-molde-f1)]">
                                        ERROS COMUNS SEM MÉTODO
                                    </p>
                                    <ul className="space-y-2.5 text-xs sm:text-sm text-[#5C4E44] font-[family-name:var(--font-inter-molde-f1)]">
                                        <li className="flex items-start gap-2.5">
                                            <span className="text-[#E11D48] font-bold mt-0.5" aria-hidden="true">✕</span>
                                            <span>Descolamento lateral e infiltrações com poucos dias</span>
                                        </li>
                                        <li className="flex items-start gap-2.5">
                                            <span className="text-[#E11D48] font-bold mt-0.5" aria-hidden="true">✕</span>
                                            <span>Degrau aparente na área da cutícula e bolhas de ar</span>
                                        </li>
                                        <li className="flex items-start gap-2.5">
                                            <span className="text-[#E11D48] font-bold mt-0.5" aria-hidden="true">✕</span>
                                            <span>Excesso de produto e muito tempo perdido no lixamento</span>
                                        </li>
                                        <li className="flex items-start gap-2.5">
                                            <span className="text-[#E11D48] font-bold mt-0.5" aria-hidden="true">✕</span>
                                            <span>Unhas sem ponto de tensão (apex) e sem simetria</span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="rounded-2xl bg-[#1E1712] border border-[#3B2E24] p-5 sm:p-6 text-left shadow-lg">
                                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#4ADE80] mb-3 font-[family-name:var(--font-inter-molde-f1)]">
                                        EXECUÇÃO COM ARQUITETURA F1
                                    </p>
                                    <ul className="space-y-2.5 text-xs sm:text-sm text-[#EAE0D5] font-[family-name:var(--font-inter-molde-f1)]">
                                        <li className="flex items-start gap-2.5">
                                            <span className="text-[#4ADE80] font-bold mt-0.5" aria-hidden="true">✓</span>
                                            <span>Escolha exata do molde e preparação de máxima aderência</span>
                                        </li>
                                        <li className="flex items-start gap-2.5">
                                            <span className="text-[#4ADE80] font-bold mt-0.5" aria-hidden="true">✓</span>
                                            <span>Nivelamento limpo na cutícula sem degrau e sem bolhas</span>
                                        </li>
                                        <li className="flex items-start gap-2.5">
                                            <span className="text-[#4ADE80] font-bold mt-0.5" aria-hidden="true">✓</span>
                                            <span>Controle de produto para lixamento técnico mínimo</span>
                                        </li>
                                        <li className="flex items-start gap-2.5">
                                            <span className="text-[#4ADE80] font-bold mt-0.5" aria-hidden="true">✓</span>
                                            <span>Curvatura, apex resistente e acabamento natural de salão</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="text-center">
                            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7B6554] font-[family-name:var(--font-inter-molde-f1)]">
                                — RESULTADOS COMPROVADOS
                            </p>

                            <h2 className="font-[family-name:var(--font-playfair-molde-f1)] text-3xl sm:text-4xl font-semibold leading-[1.14] text-[#1A1410] mt-3 mb-3">
                                O que{" "}
                                <span className="italic font-medium text-[#9E7B5F]">
                                    nossas alunas
                                </span>{" "}
                                falam na prática?
                            </h2>

                            <p className="text-[#4E4239] text-sm sm:text-base max-w-md mx-auto mb-8 font-[family-name:var(--font-inter-molde-f1)]">
                                De iniciantes a profissionais que já atendiam em mesa: confira relatos reais enviados no WhatsApp após aplicarem o método da Mariana Nails:
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
                            <div className="max-w-[340px] md:max-w-none mx-auto w-full rounded-2xl overflow-hidden border border-[#D8C8B8] shadow-md bg-white">
                                <Image
                                    src="/images/mca/feedback-1.webp"
                                    alt="Feedback de aluna - Conversa WhatsApp sobre os cursos Mariana Nails"
                                    width={540}
                                    height={1169}
                                    className="w-full h-auto"
                                    loading="lazy"
                                    sizes="(max-width: 768px) 340px, 300px"
                                />
                            </div>
                            <div className="max-w-[340px] md:max-w-none mx-auto w-full rounded-2xl overflow-hidden border border-[#D8C8B8] shadow-md bg-white">
                                <Image
                                    src="/images/mca/feedback-2.webp"
                                    alt="Feedback de aluna - Conversa WhatsApp sobre os cursos Mariana Nails"
                                    width={540}
                                    height={1169}
                                    className="w-full h-auto"
                                    loading="lazy"
                                    sizes="(max-width: 768px) 340px, 300px"
                                />
                            </div>
                            <div className="max-w-[340px] md:max-w-none mx-auto w-full rounded-2xl overflow-hidden border border-[#D8C8B8] shadow-md bg-white">
                                <Image
                                    src="/images/mca/feedback-3.webp"
                                    alt="Feedback de aluna - Conversa WhatsApp sobre os cursos Mariana Nails"
                                    width={540}
                                    height={1169}
                                    className="w-full h-auto"
                                    loading="lazy"
                                    sizes="(max-width: 768px) 340px, 300px"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== SEÇÃO ESCURA: PARA QUEM É + AULAS + BÔNUS + CTA ========== */}
            <section
                className="bg-[#140F0B] text-[#FAF6F0] py-14 sm:py-16 px-5"
                style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 2200px' }}
            >
                <div className="max-w-3xl mx-auto">

                    {/* Para Quem É */}
                    <div className="text-center mb-16">
                        <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9AA8E] font-[family-name:var(--font-inter-molde-f1)]">
                            — PARA QUEM É O CURSO
                        </p>
                        <h2 className="font-[family-name:var(--font-playfair-molde-f1)] text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#FAF6F0] mt-3 mb-7">
                            A{" "}
                            <span className="italic font-medium text-[#C9AA8E]">Arquitetura do Molde F1</span>{" "}
                            é para você que quer:
                        </h2>

                        <div className="bg-[#1E1712] border border-[#3B2E24] rounded-2xl p-6 sm:p-8 text-left max-w-2xl mx-auto shadow-lg">
                            <ul className="space-y-4">
                                <CheckItem>Escolher a numeração certa do Molde F1 para cada dedo sem folgas nem aperto</CheckItem>
                                <CheckItem>Preparar a lâmina natural com segurança para evitar descolamentos e infiltrações</CheckItem>
                                <CheckItem>Controlar a quantidade de produto, construir apex resistente e eliminar bolhas</CheckItem>
                                <CheckItem>Fazer o desmolde limpo e nivelar a área da cutícula sem degrau</CheckItem>
                                <CheckItem>Entregar alongamentos simétricos com acabamento profissional e menos tempo de lixamento</CheckItem>
                            </ul>
                        </div>
                    </div>

                    {/* O Que Você Recebe Hoje (4 Aulas Práticas + 1 E-book Bônus) */}
                    <div>
                        <div className="text-center mb-8">
                            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9AA8E] font-[family-name:var(--font-inter-molde-f1)]">
                                — GRADE COMPLETA DO CURSO
                            </p>
                            <h2 className="font-[family-name:var(--font-playfair-molde-f1)] text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#FAF6F0] mt-3 mb-2">
                                Formação objetiva{" "}
                                <span className="italic font-medium text-[#C9AA8E]">em 4 aulas práticas + 1 e-book bônus</span>
                            </h2>
                            <p className="text-xs sm:text-sm text-[#BFB5AB] font-[family-name:var(--font-inter-molde-f1)]">
                                Toque em cada aula para ver os detalhes do conteúdo prático.
                            </p>
                        </div>

                        <ModuleGallery />

                        {/* E-book Bônus Exclusivo */}
                        <div className="max-w-2xl mx-auto mt-8">
                            <div className="flex items-center justify-between gap-2 mb-3 px-1">
                                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#4ADE80] font-[family-name:var(--font-inter-molde-f1)]">
                                    + BÔNUS EXCLUSIVO INCLUSO HOJE
                                </p>
                                <span className="text-[11px] text-[#BFB5AB] font-[family-name:var(--font-inter-molde-f1)]">
                                    Grátis na inscrição
                                </span>
                            </div>

                            <div className="bg-[#1E1712] border border-[#C9AA8E]/45 rounded-2xl p-4 sm:p-5 flex items-center gap-4 sm:gap-5 shadow-lg">
                                <div className="relative w-[84px] sm:w-[96px] aspect-[4/5] flex-shrink-0 rounded-xl overflow-hidden border border-white/10 shadow-md">
                                    <Image
                                        src="/images/capa_apostila_AMF1.png"
                                        alt="E-book Bônus: Guia Rápido de Arquitetura no Molde F1"
                                        fill
                                        className="object-cover"
                                        loading="lazy"
                                        sizes="(max-width: 640px) 84px, 96px"
                                    />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <span className="inline-block bg-[#C9AA8E]/15 border border-[#C9AA8E]/40 text-[#E5CEB8] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-1.5">
                                        1 E-BOOK BÔNUS
                                    </span>
                                    <h3 className="font-[family-name:var(--font-playfair-molde-f1)] text-base sm:text-lg font-bold text-[#FAF6F0] leading-snug">
                                        Guia Rápido de Arquitetura no Molde F1
                                    </h3>
                                    <p className="text-xs sm:text-sm text-[#BFB5AB] leading-relaxed mt-1 font-[family-name:var(--font-inter-molde-f1)]">
                                        Material de apoio ilustrado para consultar medidas, escolha de numeração do molde, controle de quantidade de produto e checklist de acabamento direto na sua mesa de atendimento.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Card Resumo */}
                        <div className="max-w-2xl mx-auto mt-5 bg-[#1E1712] border border-[#3B2E24] rounded-2xl p-5 shadow-lg">
                            <div className="flex items-end justify-between gap-4">
                                <div>
                                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C9AA8E] mb-1 font-[family-name:var(--font-inter-molde-f1)]">
                                        CONTEÚDO COMPLETO DO CURSO
                                    </p>
                                    <p className="font-[family-name:var(--font-playfair-molde-f1)] text-xl sm:text-2xl font-bold text-[#FAF6F0]">
                                        4 Aulas Práticas + 1 E-book Bônus
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="font-[family-name:var(--font-playfair-molde-f1)] italic text-2xl sm:text-3xl font-medium text-[#FAF6F0] leading-none">
                                        5
                                    </p>
                                    <p className="text-[11px] sm:text-xs text-[#BFB5AB] mt-1 font-[family-name:var(--font-inter-molde-f1)]">
                                        entregáveis completos
                                    </p>
                                </div>
                            </div>
                            <div className="mt-4 h-[2px] w-full bg-gradient-to-r from-[#C9AA8E]/60 via-[#E8D2BD] to-[#C9AA8E]/60 rounded-full" />
                        </div>

                        {/* Bloco Dramático de Acesso / CTA */}
                        <div className="max-w-md mx-auto text-center mt-12">
                            <p className="font-[family-name:var(--font-playfair-molde-f1)] text-xl sm:text-2xl text-[#D6CEC5] leading-snug">
                                Comece hoje mesmo a dominar a Arquitetura do Molde F1:
                            </p>
                            <div className="my-2">
                                <span className="font-[family-name:var(--font-playfair-molde-f1)] italic font-bold text-4xl sm:text-5xl tracking-tight bg-gradient-to-b from-[#FAF6F0] via-[#E5CEB8] to-[#B59272] bg-clip-text text-transparent">
                                    Acesso Imediato
                                </span>
                            </div>
                            <p className="text-sm sm:text-base font-medium text-[#CFC5BB] mb-6 font-[family-name:var(--font-inter-molde-f1)]">
                                4 aulas práticas em vídeo + 1 e-book bônus liberados logo após a confirmação
                            </p>

                            <CTAButtonWithParams location="pricing">
                                GARANTIR MINHA VAGA AGORA
                            </CTAButtonWithParams>

                            <div className="flex items-center justify-center gap-2 text-[#CFC5BB] text-xs mt-4 font-[family-name:var(--font-inter-molde-f1)]">
                                <ShieldIcon />
                                <span>Pagamento seguro via Hubla • Acesso online imediato</span>
                            </div>
                        </div>
                    </div>

                    {/* Sobre a Expert */}
                    <div className="mt-16 max-w-2xl mx-auto">
                        <div className="bg-[#1E1712] border border-[#3B2E24] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 shadow-lg">
                            <div className="relative w-40 sm:w-44 aspect-square flex-shrink-0 rounded-2xl overflow-hidden border border-[#564436] bg-[radial-gradient(circle_at_center,rgba(196,154,116,0.22)_0%,#140F0B_75%)]">
                                <Image
                                    src="/images/mca/mariana-sobre.webp"
                                    alt="Mariana Nails - Instrutora de Arquitetura do Molde F1"
                                    width={320}
                                    height={320}
                                    className="w-full h-full object-cover object-top"
                                    loading="lazy"
                                    sizes="(max-width: 640px) 160px, 176px"
                                />
                            </div>
                            <div className="text-center sm:text-left">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C9AA8E] mb-1.5 font-[family-name:var(--font-inter-molde-f1)]">
                                    — SUA INSTRUTORA
                                </p>
                                <h3 className="font-[family-name:var(--font-playfair-molde-f1)] text-2xl sm:text-3xl font-semibold text-[#FAF6F0] mb-3">
                                    Quem é{" "}
                                    <span className="italic font-medium text-[#C9AA8E]">Mariana Nails?</span>
                                </h3>
                                <p className="text-[#CFC5BB] leading-relaxed text-sm mb-3 font-[family-name:var(--font-inter-molde-f1)]">
                                    Instrutora Master especialista em nail design, alongamento na fibra de vidro,{" "}
                                    <strong className="text-[#FAF6F0] font-semibold">Molde F1, Molde Russo e cutilagem avançada</strong>.
                                    Mais de 8 anos de prática em mesa e mais de{" "}
                                    <strong className="text-[#FAF6F0] font-semibold">500 alunas formadas</strong>.
                                </p>
                                <p className="text-[#BFB5AB] leading-relaxed text-xs sm:text-sm mb-4 font-[family-name:var(--font-inter-molde-f1)]">
                                    Com método direto, aplicável e focado em resultado de salão, Mariana ensina os fundamentos exatos de arquitetura e controle de produto para você entregar alongamentos limpos, simétricos e duráveis.
                                </p>
                                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#3B2E24] text-center sm:text-left">
                                    <div>
                                        <p className="font-[family-name:var(--font-playfair-molde-f1)] text-lg sm:text-xl font-bold text-[#FAF6F0] leading-none">+8 anos</p>
                                        <p className="text-[10px] text-[#BFB5AB] mt-1 font-[family-name:var(--font-inter-molde-f1)]">de bancada real</p>
                                    </div>
                                    <div>
                                        <p className="font-[family-name:var(--font-playfair-molde-f1)] text-lg sm:text-xl font-bold text-[#FAF6F0] leading-none">+500</p>
                                        <p className="text-[10px] text-[#BFB5AB] mt-1 font-[family-name:var(--font-inter-molde-f1)]">alunas formadas</p>
                                    </div>
                                    <div>
                                        <p className="font-[family-name:var(--font-playfair-molde-f1)] text-lg sm:text-xl font-bold text-[#FAF6F0] leading-none">4 aulas</p>
                                        <p className="text-[10px] text-[#BFB5AB] mt-1 font-[family-name:var(--font-inter-molde-f1)]">+ 1 e-book bônus</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== SEÇÃO FINAL CLARA: FAQ + CARD ELEVADO + FOOTER ========== */}
            <section
                className="bg-[#EFE5DA] text-[#1A1410] rounded-t-[28px] sm:rounded-t-[36px] pt-14 pb-10 px-5"
                style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 1100px' }}
            >
                {/* FAQ Direto (Nativo <details>/<summary>, zero JS) */}
                <div className="max-w-2xl mx-auto mb-12">
                    <div className="text-center mb-7">
                        <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7B6554] font-[family-name:var(--font-inter-molde-f1)]">
                            — DÚVIDAS FREQUENTES
                        </p>
                        <h2 className="font-[family-name:var(--font-playfair-molde-f1)] text-2xl sm:text-3xl font-semibold leading-[1.15] text-[#1A1410] mt-2.5">
                            Perguntas{" "}
                            <span className="italic font-medium text-[#9E7B5F]">rápidas</span>{" "}
                            antes de entrar
                        </h2>
                    </div>

                    <div className="space-y-3">
                        {FAQS.map((item) => (
                            <details
                                key={item.pergunta}
                                className="group rounded-2xl bg-[#F8F3ED] border border-[#E2D5C8] px-5 py-4"
                            >
                                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-[family-name:var(--font-playfair-molde-f1)] text-base sm:text-lg font-semibold text-[#1A1410]">
                                    <span>{item.pergunta}</span>
                                    <span className="text-[#9E7B5F] text-xl leading-none transition-transform duration-200 group-open:rotate-45" aria-hidden="true">
                                        +
                                    </span>
                                </summary>
                                <p className="mt-3 text-xs sm:text-sm text-[#5C4E44] leading-relaxed font-[family-name:var(--font-inter-molde-f1)]">
                                    {item.resposta}
                                </p>
                            </details>
                        ))}
                    </div>
                </div>

                {/* Card CTA Final Elevado */}
                <div className="relative overflow-hidden max-w-md mx-auto bg-[#F8F3ED] border border-[#E2D5C8] rounded-3xl p-7 sm:p-9 text-center shadow-sm">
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
                        <h2 className="font-[family-name:var(--font-playfair-molde-f1)] text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#1A1410] mb-3">
                            Nenhuma nail designer deveria{" "}
                            <span className="italic font-medium text-[#9E7B5F]">
                                sofrer com descolamentos.
                            </span>
                        </h2>

                        <p className="text-sm text-[#5C4E44] leading-relaxed mb-6 font-[family-name:var(--font-inter-molde-f1)]">
                            Garanta agora seu acesso às 4 aulas práticas de Arquitetura do Molde F1 + 1 e-book bônus exclusivo para aplicar direto na sua mesa.
                        </p>

                        <CTAButtonWithParams location="footer">
                            ACESSAR ARQUITETURA DO MOLDE F1
                        </CTAButtonWithParams>

                        <p className="text-[11px] text-[#6E5F53] mt-3 font-[family-name:var(--font-inter-molde-f1)]">
                            Pagamento 100% seguro via Hubla • Acesso imediato
                        </p>
                    </div>
                </div>

                {/* Footer Editorial Minimalista */}
                <footer className="max-w-md mx-auto mt-10 text-center">
                    <p className="font-[family-name:var(--font-playfair-molde-f1)] text-2xl font-semibold text-[#1A1410] leading-tight">
                        <span className="text-xs uppercase tracking-[0.2em] block font-[family-name:var(--font-inter-molde-f1)] font-medium text-[#6E5F53] mb-0.5">
                            Curso Online
                        </span>
                        <span className="italic">Arquitetura do Molde F1</span>
                    </p>

                    <p className="text-[#6E5F53] text-xs mt-4 mb-3 font-[family-name:var(--font-inter-molde-f1)]">
                        © {new Date().getFullYear()} Mariana Nails. Todos os direitos reservados.
                    </p>

                    <div className="flex flex-wrap justify-center items-center gap-2 text-xs text-[#6E5F53] font-[family-name:var(--font-inter-molde-f1)]">
                        <Link href="/cursos" className="py-1.5 px-2 text-[#6E5F53] hover:text-[#1A1410]">
                            Ver todos os cursos
                        </Link>
                        <span aria-hidden="true">•</span>
                        <Link href="/cutilagem" className="py-1.5 px-2 text-[#6E5F53] hover:text-[#1A1410]">
                            Manual de Cutilagem Avançada
                        </Link>
                        <span aria-hidden="true">•</span>
                        <a
                            id="btn-whatsapp-molde-f1"
                            href="https://wa.me/5511944598264"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="py-1.5 px-2 text-[#6E5F53] hover:text-[#1A1410]"
                        >
                            Suporte via WhatsApp
                        </a>
                    </div>
                </footer>
            </section>
        </div>
    );
}
