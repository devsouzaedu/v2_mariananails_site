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
            'Você recebe acesso às 4 aulas práticas em vídeo, direto ao ponto, mostrando toda a execução passo a passo na bancada, além de 1 e-book bônus exclusivo (Guia Rápido de Arquitetura no Molde F1) para consulta rápida na sua mesa.',
    },
    {
        pergunta: 'Qual é o formato do curso e como recebo o acesso?',
        resposta:
            'O curso é 100% online, com aulas gravadas para você assistir pelo celular ou computador, no seu ritmo. Assim que o pagamento é confirmado pela Hubla, o acesso às 4 aulas práticas e ao e-book bônus chega imediatamente no seu e-mail e WhatsApp.',
    },
    {
        pergunta: 'Preciso já saber trabalhar com unhas para fazer o curso?',
        resposta:
            'Não necessariamente, mas quem já atende aproveita ainda mais rápido. O método serve tanto para quem está começando no Molde F1 e quer aprender com a base arquitetônica certa quanto para nail designers que já atendem e querem eliminar degraus na cutícula, bolhas, descolamentos e excesso de lixamento.',
    },
    {
        pergunta: 'Quem é a instrutora e terei suporte para dúvidas?',
        resposta:
            'A instrutora é Mariana Nails, instrutora Master especialista em nail design, fibra de vidro, Molde F1, Molde Russo e cutilagem avançada, com mais de 8 anos de bancada e mais de 500 alunas formadas. Você também conta com canal de suporte via WhatsApp.',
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
                        do <span className="italic font-medium text-[#C9AA8E]">Molde F1</span> com acoplagem{" "}
                        <span className="italic font-medium text-[#C9AA8E]">perfeita.</span>
                    </h1>

                    {/* Subtítulo Editorial */}
                    <p className="text-sm sm:text-base text-[#CFC5BB] leading-relaxed max-w-md mx-auto mb-6 font-[family-name:var(--font-inter-molde-f1)]">
                        Aprenda na prática em{" "}
                        <strong className="text-[#FAF6F0] font-semibold">4 aulas diretas ao ponto + 1 e-book bônus</strong>{" "}
                        como entregar acoplagem rente à cutícula, trabalho limpo e acabamento natural — sem depender da lixa para corrigir.
                    </p>

                    {/* CTA Principal */}
                    <div className="w-full max-w-md mx-auto">
                        <CTAButtonWithParams location="hero">
                            QUERO APRENDER A ACOPLAGEM PERFEITA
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
                            — ACOPLAGEM &amp; TRABALHO LIMPO
                        </p>

                        <h2 className="font-[family-name:var(--font-playfair-molde-f1)] text-3xl sm:text-4xl font-semibold leading-[1.14] text-[#1A1410] mt-3 mb-4">
                            Se errar na acoplagem do Molde F1,{" "}
                            <span className="italic font-medium text-[#9E7B5F]">
                                a unha descola e vira horas de lixa.
                            </span>
                        </h2>

                        <p className="text-[#4E4239] text-sm sm:text-base leading-relaxed font-[family-name:var(--font-inter-molde-f1)]">
                            Quando o molde não encaixa rente ou o controle de produto falha, sobra degrau na cutícula,
                            aparecem bolhas e você perde tempo tentando corrigir na lixa o que já deveria sair limpo do molde.
                        </p>

                        {/* Card com Foto de Resultado + Overlay Editorial */}
                        <div className="relative max-w-sm mx-auto mt-7 rounded-2xl overflow-hidden border border-[#D8C8B8] shadow-xl">
                            <Image
                                src="/images/fotos_molde_f1_curso_melhor_curso_online_molde_f1_arquitetura_molde_f1_mariananailsz (2).jpeg"
                                alt="Resultado de alongamento com Arquitetura do Molde F1 por Mariana Nails"
                                width={480}
                                height={600}
                                className="w-full aspect-[4/5] object-cover"
                                loading="lazy"
                                sizes="(max-width: 768px) 340px, 384px"
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#140F0B]/95 via-[#140F0B]/60 to-transparent p-5 text-left">
                                <p className="font-[family-name:var(--font-playfair-molde-f1)] italic text-3xl sm:text-4xl font-medium text-[#FAF6F0] leading-none mb-1.5">
                                    Acoplagem &amp; naturalidade
                                </p>
                                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#D8BFA8] font-[family-name:var(--font-inter-molde-f1)]">
                                    TRABALHO LIMPO • ZERO DEGRAU NA CUTÍCULA
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Fotos reais das aulas */}
                    <div className="mt-10 max-w-3xl mx-auto">
                        <div className="text-center mb-5">
                            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7B6554] font-[family-name:var(--font-inter-molde-f1)]">
                                — FOTOS REAIS DAS AULAS
                            </p>
                            <p className="font-[family-name:var(--font-playfair-molde-f1)] text-xl sm:text-2xl font-semibold text-[#1A1410] mt-1.5">
                                Esse é o <span className="italic font-medium text-[#9E7B5F]">acabamento</span> que você vai entregar
                            </p>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                            {[
                                {
                                    src: '/images/fotos_molde_f1_curso_melhor_curso_online_molde_f1_arquitetura_molde_f1_mariananailsz (1).jpeg',
                                    alt: 'Resultado real de alongamento no Molde F1 - Mariana Nails',
                                },
                                {
                                    src: '/images/fotos_molde_f1_curso_melhor_curso_online_molde_f1_arquitetura_molde_f1_mariananailsz (2).jpeg',
                                    alt: 'Acoplagem rente à cutícula no Molde F1 - Mariana Nails',
                                },
                                {
                                    src: '/images/fotos_molde_f1_curso_melhor_curso_online_molde_f1_arquitetura_molde_f1_mariananailsz (4).jpeg',
                                    alt: 'Acabamento natural e trabalho limpo no Molde F1 - Mariana Nails',
                                },
                                {
                                    src: '/images/fotos_molde_f1_curso_melhor_curso_online_molde_f1_arquitetura_molde_f1_mariananailsz (8).jpeg',
                                    alt: 'Estrutura firme e curvatura simétrica no Molde F1 - Mariana Nails',
                                },
                            ].map((photo) => (
                                <div
                                    key={photo.src}
                                    className="rounded-2xl overflow-hidden border border-[#D8C8B8] shadow-md bg-white"
                                >
                                    <Image
                                        src={photo.src}
                                        alt={photo.alt}
                                        width={400}
                                        height={500}
                                        className="w-full aspect-[4/5] object-cover"
                                        loading="lazy"
                                        sizes="(max-width: 640px) 45vw, 180px"
                                    />
                                </div>
                            ))}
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
                                    Trabalho limpo é o resultado de quem{" "}
                                    <span className="italic font-medium text-[#9E7B5F]">domina a técnica</span>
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
                                            <span>Acoplagem afastada ou com degrau aparente na área da cutícula</span>
                                        </li>
                                        <li className="flex items-start gap-2.5">
                                            <span className="text-[#E11D48] font-bold mt-0.5" aria-hidden="true">✕</span>
                                            <span>Excesso de produto e horas perdidas tentando corrigir na lixa</span>
                                        </li>
                                        <li className="flex items-start gap-2.5">
                                            <span className="text-[#E11D48] font-bold mt-0.5" aria-hidden="true">✕</span>
                                            <span>Bolhas de ar, descolamento lateral e infiltrações precoces</span>
                                        </li>
                                        <li className="flex items-start gap-2.5">
                                            <span className="text-[#E11D48] font-bold mt-0.5" aria-hidden="true">✕</span>
                                            <span>Estrutura frágil que não se mantém bonita até a manutenção</span>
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
                                            <span>Acoplagem rente à cutícula com acabamento natural e sem degrau</span>
                                        </li>
                                        <li className="flex items-start gap-2.5">
                                            <span className="text-[#4ADE80] font-bold mt-0.5" aria-hidden="true">✓</span>
                                            <span>Controle preciso de produto sem depender da lixa para corrigir</span>
                                        </li>
                                        <li className="flex items-start gap-2.5">
                                            <span className="text-[#4ADE80] font-bold mt-0.5" aria-hidden="true">✓</span>
                                            <span>Encaixe exato do molde e preparação para máxima aderência</span>
                                        </li>
                                        <li className="flex items-start gap-2.5">
                                            <span className="text-[#4ADE80] font-bold mt-0.5" aria-hidden="true">✓</span>
                                            <span>Estrutura firme, curvatura simétrica e resultado intacto até a manutenção</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="text-center">
                            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7B6554] font-[family-name:var(--font-inter-molde-f1)]">
                                — QUEM JÁ APRENDEU COM A MARIANA
                            </p>

                            <h2 className="font-[family-name:var(--font-playfair-molde-f1)] text-3xl sm:text-4xl font-semibold leading-[1.14] text-[#1A1410] mt-3 mb-3">
                                O trabalho que as{" "}
                                <span className="italic font-medium text-[#9E7B5F]">
                                    clientes reconhecem
                                </span>{" "}
                                de longe
                            </h2>

                            <p className="text-[#4E4239] text-sm sm:text-base max-w-md mx-auto mb-8 font-[family-name:var(--font-inter-molde-f1)]">
                                Mensagens reais que as alunas mandaram no WhatsApp depois de colocar a técnica da Mariana Nails em prática na mesa:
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
                                <CheckItem>Dominar a acoplagem rente à cutícula com acabamento natural e zero degrau</CheckItem>
                                <CheckItem>Escolher a numeração exata do Molde F1 para cada dedo sem folgas nem aperto</CheckItem>
                                <CheckItem>Preparar a lâmina natural com segurança para evitar descolamentos até a manutenção</CheckItem>
                                <CheckItem>Controlar o produto dentro do molde para construir apex firme sem depender da lixa</CheckItem>
                                <CheckItem>Entregar um trabalho limpo, simétrico e mais rápido direto na sua mesa</CheckItem>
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
                                        src="/images/ebook_arquitetura.png"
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
                                Seu próximo passo para uma acoplagem perfeita:
                            </p>
                            <div className="my-2">
                                <span className="font-[family-name:var(--font-playfair-molde-f1)] italic font-bold text-4xl sm:text-5xl tracking-tight bg-gradient-to-b from-[#FAF6F0] via-[#E5CEB8] to-[#B59272] bg-clip-text text-transparent">
                                    Acesso Imediato
                                </span>
                            </div>
                            <p className="text-sm sm:text-base font-medium text-[#CFC5BB] mb-6 font-[family-name:var(--font-inter-molde-f1)]">
                                4 aulas práticas direto ao ponto + 1 e-book bônus liberados logo após a confirmação
                            </p>

                            <CTAButtonWithParams location="pricing">
                                QUERO MINHA ACOPLAGEM PERFEITA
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
                                    — QUEM TE ENSINA
                                </p>
                                <h3 className="font-[family-name:var(--font-playfair-molde-f1)] text-2xl sm:text-3xl font-semibold text-[#FAF6F0] mb-3">
                                    Experiência de bancada com{" "}
                                    <span className="italic font-medium text-[#C9AA8E]">Mariana Nails</span>
                                </h3>
                                <p className="text-[#CFC5BB] leading-relaxed text-sm mb-3 font-[family-name:var(--font-inter-molde-f1)]">
                                    Instrutora Master especialista em nail design, fibra de vidro,{" "}
                                    <strong className="text-[#FAF6F0] font-semibold">Molde F1, Molde Russo e cutilagem avançada</strong>,
                                    com mais de 8 anos de bancada e mais de{" "}
                                    <strong className="text-[#FAF6F0] font-semibold">500 alunas formadas</strong>.
                                </p>
                                <p className="text-[#BFB5AB] leading-relaxed text-xs sm:text-sm mb-4 font-[family-name:var(--font-inter-molde-f1)]">
                                    Ajustei cada detalhe da técnica para entregar um trabalho limpo: acoplagem rente à cutícula, estrutura firme e acabamento natural que se mantém bonito até a manutenção — mostrando tudo na prática, sem esconder o processo.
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
                            Seu próximo nível no Molde F1 começa com{" "}
                            <span className="italic font-medium text-[#9E7B5F]">
                                um trabalho mais limpo.
                            </span>
                        </h2>

                        <p className="text-sm text-[#5C4E44] leading-relaxed mb-6 font-[family-name:var(--font-inter-molde-f1)]">
                            Garanta agora seu acesso às 4 aulas práticas de Arquitetura do Molde F1 + 1 e-book bônus exclusivo e leve esse acabamento para a sua mesa.
                        </p>

                        <CTAButtonWithParams location="footer">
                            QUERO UM TRABALHO MAIS LIMPO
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
