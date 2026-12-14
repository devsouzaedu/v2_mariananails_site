import React from 'react';
import Image from 'next/image';
import { UrgencyHeader, CTAButton, WhatsAppButton, WHATSAPP_URL } from './components';

// ============================================
// CONFIGURAÇÕES
// ============================================
const INVESTIMENTO = "2.500,00";
const INVESTIMENTO_INTEIRO = "2.500";

// Check Item com SVG inline no tema editorial escuro
const CheckItem = ({ children }: { children: React.ReactNode }) => (
    <li className="flex items-start gap-3 text-[#EAE0D5] text-sm sm:text-base font-[family-name:var(--font-inter-imersao)] leading-relaxed">
        <span className="w-5 h-5 rounded-full bg-[#00B85C]/15 border border-[#00B85C]/35 flex items-center justify-center mt-0.5 flex-shrink-0">
            <svg className="w-3 h-3 text-[#4ADE80]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                />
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

const CRONOGRAMA_DIAS = [
    {
        numero: "01",
        titulo: "Dia 1 — Domingo",
        subtitulo: "Fundação, Estrutura & Fibra de Vidro",
        topicos: [
            "Preparação técnica e cuidados com a cutícula",
            "Técnicas profissionais de alongamento",
            "Aplicação de fibra de vidro com naturalidade",
            "Modelagem perfeita e controle de ponto de tensão",
        ],
    },
    {
        numero: "02",
        titulo: "Dia 2 — Segunda",
        subtitulo: "Acabamento, Nail Art & Posicionamento",
        topicos: [
            "Esmaltação em gel profissional sem escorrer",
            "Nail art tendência e técnicas de decoração",
            "Finalização de alto padrão pronta para fotos",
            "Como precificar seus serviços e faturar mais",
        ],
    },
];

// ============================================
// PÁGINA PRINCIPAL (Server Component)
// ============================================
export default function ImersaoPage() {
    return (
        <div className="min-h-screen overflow-x-hidden bg-[#140F0B] text-[#FAF6F0] font-[family-name:var(--font-inter-imersao)]">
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
                    <path d="M70 320C120 130 330 40 530 105" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M120 345C205 165 395 110 565 185" stroke="currentColor" strokeWidth="1" />
                </svg>

                <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center text-center">
                    {/* Retrato Centralizado com fade suave na base */}
                    <div className="relative w-[248px] sm:w-[290px] md:w-[320px] mx-auto">
                        <picture>
                            <source srcSet="/images/mca/mariana-hero.avif" type="image/avif" />
                            <img
                                src="/images/mca/mariana-hero.webp"
                                alt="Mariana Nails - Imersão Presencial VIP Nail Designer"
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
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l2.6 5.3 5.9.8-4.2 4.1 1 5.8L12 16.2 6.7 19l1-5.8L3.5 9.1l5.9-.8L12 3z" />
                        </svg>
                        <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EAE0D5] font-[family-name:var(--font-inter-imersao)]">
                            IMERSÃO PRESENCIAL VIP • 2 DIAS EM BARUERI - SP
                        </span>
                    </div>

                    {/* Título Principal em Playfair Display */}
                    <h1 className="font-[family-name:var(--font-playfair-imersao)] text-[32px] leading-[1.12] sm:text-[42px] md:text-[46px] md:leading-[1.1] font-semibold text-[#FAF6F0] mt-5 mb-4 tracking-[-0.01em]">
                        Domine o{" "}
                        <span className="italic font-medium text-[#C9AA8E]">Nail Design</span>
                        <br />
                        de alto padrão em{" "}
                        <span className="italic font-medium text-[#C9AA8E]">2 dias VIP.</span>
                    </h1>

                    {/* Subtítulo Editorial */}
                    <p className="text-sm sm:text-base text-[#CFC5BB] leading-relaxed max-w-md mx-auto mb-6 font-[family-name:var(--font-inter-imersao)]">
                        Uma imersão presencial exclusiva com{" "}
                        <strong className="text-[#FAF6F0] font-semibold">Mariana Nails &amp; Gilmara Oliver</strong>{" "}
                        (Domingo e Segunda) com acompanhamento próximo, prática real, material e certificado inclusos — por{" "}
                        <strong className="text-[#FAF6F0] font-semibold">R$ {INVESTIMENTO}</strong>.
                    </p>

                    {/* CTAs Principais */}
                    <div className="w-full max-w-md mx-auto space-y-3">
                        <CTAButton location="hero">
                            GARANTIR MINHA VAGA VIP
                        </CTAButton>
                        <WhatsAppButton location="hero" variant="dark">
                            Falar com a equipe no WhatsApp
                        </WhatsAppButton>
                        <p className="text-[11px] sm:text-xs text-[#9D9287] pt-1 font-[family-name:var(--font-inter-imersao)]">
                            2 dias VIP • R$ {INVESTIMENTO} • Barueri - SP • Material e certificado inclusos
                        </p>
                    </div>
                </div>
            </section>

            {/* ========== SEÇÃO CLARA ARREDONDADA: DOR + PROVA VISUAL + GALERIA ========== */}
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
                    <path d="M40 480C120 220 340 80 560 120" stroke="currentColor" strokeWidth="2" />
                    <path d="M90 540C200 280 410 180 590 250" stroke="currentColor" strokeWidth="1.5" />
                </svg>

                <div className="relative z-10 max-w-4xl mx-auto">
                    {/* Dor / Problema + Prova Visual */}
                    <div className="max-w-xl mx-auto text-center">
                        <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7B6554] font-[family-name:var(--font-inter-imersao)]">
                            — EXPERIÊNCIA VIP PRESENCIAL
                        </p>

                        <h2 className="font-[family-name:var(--font-playfair-imersao)] text-3xl sm:text-4xl font-semibold leading-[1.14] text-[#1A1410] mt-3 mb-4">
                            Cansada de trabalhar sem ter{" "}
                            <span className="italic font-medium text-[#9E7B5F]">
                                resultados de alto padrão?
                            </span>
                        </h2>

                        <p className="text-[#4E4239] text-sm sm:text-base leading-relaxed font-[family-name:var(--font-inter-imersao)]">
                            Se você quer sair do básico e se tornar uma Nail Designer completa — capaz de entregar estrutura
                            impecável, cobrar mais caro pelo seu atendimento e lotar a agenda — essa imersão presencial VIP de
                            2 dias foi feita para acelerar sua virada de chave na mesa.
                        </p>

                        {/* Card com Foto de Resultado + Overlay Editorial */}
                        <div className="relative max-w-sm mx-auto mt-7 rounded-2xl overflow-hidden border border-[#D8C8B8] shadow-xl">
                            <Image
                                src="/images/curso_unhas_nail_design_barueri_alphaville_nail_art_designer (1).webp"
                                alt="Resultado da Imersão VIP Nail Designer em Barueri"
                                width={600}
                                height={750}
                                className="w-full aspect-[4/5] object-cover"
                                loading="lazy"
                                sizes="(max-width: 768px) 340px, 384px"
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#140F0B]/95 via-[#140F0B]/60 to-transparent p-5 text-left">
                                <p className="font-[family-name:var(--font-playfair-imersao)] italic text-3xl sm:text-4xl font-medium text-[#FAF6F0] leading-none mb-1.5">
                                    2 Dias VIP
                                </p>
                                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#D8BFA8] font-[family-name:var(--font-inter-imersao)]">
                                    DOMINGO &amp; SEGUNDA • PRÁTICA REAL EM BARUERI - SP
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Galeria de Resultados */}
                    <div className="mt-16 pt-12 border-t border-[#DFD1C2] text-center">
                        <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7B6554] font-[family-name:var(--font-inter-imersao)]">
                            — RESULTADOS REAIS
                        </p>

                        <h2 className="font-[family-name:var(--font-playfair-imersao)] text-3xl sm:text-4xl font-semibold leading-[1.14] text-[#1A1410] mt-3 mb-3">
                            O nível de{" "}
                            <span className="italic font-medium text-[#9E7B5F]">
                                acabamento
                            </span>{" "}
                            que você vai dominar
                        </h2>

                        <p className="text-[#4E4239] text-sm sm:text-base max-w-md mx-auto mb-8 font-[family-name:var(--font-inter-imersao)]">
                            Veja os trabalhos produzidos e o padrão estético que nossas alunas levam para a própria mesa após a imersão:
                        </p>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5 max-w-3xl mx-auto">
                            {[2, 3, 4, 5, 6, 7].map((num) => (
                                <div
                                    key={num}
                                    className="rounded-2xl overflow-hidden border border-[#D8C8B8] shadow-md bg-[#F8F3ED]"
                                >
                                    <Image
                                        src={`/images/curso_unhas_nail_design_barueri_alphaville_nail_art_designer (${num}).webp`}
                                        alt={`Resultado da Imersão VIP Nail Designer ${num}`}
                                        width={400}
                                        height={400}
                                        className="w-full aspect-square object-cover"
                                        loading="lazy"
                                        sizes="(max-width: 768px) 170px, 240px"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== SEÇÃO ESCURA: PARA QUEM É + CRONOGRAMA + PREÇO VIP + INSTRUTORAS ========== */}
            <section
                className="bg-[#140F0B] text-[#FAF6F0] py-14 sm:py-16 px-5"
                style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 2200px' }}
            >
                <div className="max-w-3xl mx-auto">

                    {/* Para Quem É */}
                    <div className="text-center mb-16">
                        <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9AA8E] font-[family-name:var(--font-inter-imersao)]">
                            — PARA QUEM É
                        </p>
                        <h2 className="font-[family-name:var(--font-playfair-imersao)] text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#FAF6F0] mt-3 mb-7">
                            A Imersão{" "}
                            <span className="italic font-medium text-[#C9AA8E]">VIP de 2 Dias</span>{" "}
                            é para você que quer:
                        </h2>

                        <div className="bg-[#1E1712] border border-[#3B2E24] rounded-2xl p-6 sm:p-8 text-left max-w-2xl mx-auto shadow-lg">
                            <ul className="space-y-4">
                                <CheckItem>Aprender técnicas profissionais de alongamento e fibra de vidro na prática</CheckItem>
                                <CheckItem>Dominar a esmaltação em gel perfeita sem escorrer nem borrar</CheckItem>
                                <CheckItem>Criar nail arts atuais que encantam clientes exigentes</CheckItem>
                                <CheckItem>Ter acompanhamento VIP de perto para corrigir cada detalhe na hora</CheckItem>
                                <CheckItem>Cobrar muito mais pelo seu trabalho e se destacar da concorrência</CheckItem>
                                <CheckItem>Sair com material utilizado em aula e certificado reconhecido</CheckItem>
                            </ul>
                        </div>
                    </div>

                    {/* Cronograma dos 2 Dias */}
                    <div>
                        <div className="text-center mb-8">
                            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9AA8E] font-[family-name:var(--font-inter-imersao)]">
                                — CRONOGRAMA DA IMERSÃO
                            </p>
                            <h2 className="font-[family-name:var(--font-playfair-imersao)] text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#FAF6F0] mt-3 mb-2">
                                Tudo o que você vai{" "}
                                <span className="italic font-medium text-[#C9AA8E]">viver nos 2 dias VIP</span>
                            </h2>
                            <p className="text-xs sm:text-sm text-[#BFB5AB] font-[family-name:var(--font-inter-imersao)]">
                                Dois dias intensivos (Domingo e Segunda) em Barueri - SP com prática supervisionada.
                            </p>
                        </div>

                        <div className="space-y-4 max-w-2xl mx-auto">
                            {CRONOGRAMA_DIAS.map((dia) => (
                                <div
                                    key={dia.numero}
                                    className="bg-[#1E1712] border border-[#3B2E24] rounded-2xl p-6 sm:p-7 shadow-lg"
                                >
                                    <div className="flex items-start justify-between gap-4 mb-4">
                                        <div>
                                            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C9AA8E] block mb-1">
                                                IMERSÃO PRESENCIAL
                                            </span>
                                            <h3 className="font-[family-name:var(--font-playfair-imersao)] text-2xl sm:text-3xl font-semibold text-[#FAF6F0]">
                                                {dia.titulo}
                                            </h3>
                                            <p className="text-xs sm:text-sm text-[#C9AA8E] italic mt-0.5 font-[family-name:var(--font-playfair-imersao)]">
                                                {dia.subtitulo}
                                            </p>
                                        </div>
                                        <span className="font-[family-name:var(--font-playfair-imersao)] italic text-3xl sm:text-4xl font-medium text-[#C9AA8E]/60 leading-none">
                                            {dia.numero}
                                        </span>
                                    </div>
                                    <ul className="space-y-2.5 pt-3 border-t border-[#3B2E24]/80">
                                        {dia.topicos.map((topico, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-start gap-2.5 text-sm text-[#CFC5BB] font-[family-name:var(--font-inter-imersao)]"
                                            >
                                                <span className="w-1.5 h-1.5 rounded-full bg-[#C9AA8E] mt-2 flex-shrink-0" />
                                                <span>{topico}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>

                        {/* Card Resumo VIP */}
                        <div className="max-w-2xl mx-auto mt-5 bg-[#1E1712] border border-[#3B2E24] rounded-2xl p-5 shadow-lg">
                            <div className="flex items-end justify-between gap-4">
                                <div>
                                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C9AA8E] mb-1 font-[family-name:var(--font-inter-imersao)]">
                                        FORMATO EXCLUSIVO
                                    </p>
                                    <p className="font-[family-name:var(--font-playfair-imersao)] text-2xl sm:text-3xl font-bold text-[#FAF6F0]">
                                        2 Dias • VIP
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="font-[family-name:var(--font-playfair-imersao)] italic text-xl sm:text-2xl font-medium text-[#FAF6F0] leading-none">
                                        Barueri - SP
                                    </p>
                                    <p className="text-[11px] sm:text-xs text-[#BFB5AB] mt-1 font-[family-name:var(--font-inter-imersao)]">
                                        Material + Certificado inclusos
                                    </p>
                                </div>
                            </div>
                            <div className="mt-4 h-[2px] w-full bg-gradient-to-r from-[#C9AA8E]/60 via-[#E8D2BD] to-[#C9AA8E]/60 rounded-full" />
                        </div>

                        {/* Bloco Dramático de Preço */}
                        <div className="max-w-md mx-auto text-center mt-12">
                            <p className="font-[family-name:var(--font-playfair-imersao)] text-xl sm:text-2xl text-[#D6CEC5] leading-snug">
                                Experiência VIP presencial completa:
                            </p>
                            <p className="font-[family-name:var(--font-playfair-imersao)] italic text-xl sm:text-2xl text-[#C9AA8E] mt-2">
                                2 dias intensivos VIP por
                            </p>
                            <div className="my-1 tabular-nums">
                                <span className="font-[family-name:var(--font-playfair-imersao)] font-bold text-5xl sm:text-7xl tracking-tight bg-gradient-to-b from-[#FAF6F0] via-[#E5CEB8] to-[#B59272] bg-clip-text text-transparent">
                                    R$ {INVESTIMENTO_INTEIRO}
                                </span>
                            </div>
                            <p className="text-sm sm:text-base font-medium text-[#CFC5BB] mb-6 font-[family-name:var(--font-inter-imersao)]">
                                Investimento total de <strong className="text-[#FAF6F0]">R$ {INVESTIMENTO}</strong> • Turma VIP reduzida
                            </p>

                            <div className="space-y-3">
                                <CTAButton location="pricing">
                                    GARANTIR MINHA VAGA VIP AGORA
                                </CTAButton>
                                <WhatsAppButton location="pricing" variant="dark">
                                    Tirar dúvidas e consultar datas no WhatsApp
                                </WhatsAppButton>
                            </div>

                            <div className="flex items-center justify-center gap-2 text-[#CFC5BB] text-xs mt-4 font-[family-name:var(--font-inter-imersao)]">
                                <ShieldIcon />
                                <span>Material incluso • Certificado reconhecido • Vagas limitadas</span>
                            </div>
                        </div>
                    </div>

                    {/* Sobre as Instrutoras */}
                    <div className="mt-16 max-w-2xl mx-auto">
                        <div className="bg-[#1E1712] border border-[#3B2E24] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 shadow-lg">
                            <div className="relative w-40 sm:w-44 aspect-square flex-shrink-0 rounded-2xl overflow-hidden border border-[#564436] bg-[radial-gradient(circle_at_center,rgba(196,154,116,0.22)_0%,#140F0B_75%)]">
                                <Image
                                    src="/images/mariana_site.png"
                                    alt="Mariana Nails e Gilmara Oliver"
                                    width={320}
                                    height={320}
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                    sizes="(max-width: 640px) 160px, 176px"
                                />
                            </div>
                            <div className="text-center sm:text-left">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C9AA8E] mb-1.5 font-[family-name:var(--font-inter-imersao)]">
                                    — SUAS INSTRUTORAS
                                </p>
                                <h3 className="font-[family-name:var(--font-playfair-imersao)] text-2xl sm:text-3xl font-semibold text-[#FAF6F0] mb-3">
                                    Mariana Nails &amp;{" "}
                                    <span className="italic font-medium text-[#C9AA8E]">Gilmara Oliver</span>
                                </h3>
                                <p className="text-[#CFC5BB] leading-relaxed text-sm mb-3 font-[family-name:var(--font-inter-imersao)]">
                                    Especialistas em Nail Design com mais de{" "}
                                    <strong className="text-[#FAF6F0] font-semibold">8 anos de experiência</strong>. Juntas, já
                                    formaram mais de 500 alunas que hoje faturam de R$ 3.000 a R$ 10.000 por mês trabalhando com unhas.
                                </p>
                                <p className="text-[#BFB5AB] leading-relaxed text-xs sm:text-sm font-[family-name:var(--font-inter-imersao)]">
                                    Conhecidas pelas técnicas práticas e resultados rápidos, Mariana e Gilmara desenharam essa imersão
                                    VIP de 2 dias para elevar seu padrão técnico e posicionamento no mercado.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== SEÇÃO FINAL CLARA COM CARD ELEVADO E FOOTER ========== */}
            <section
                className="bg-[#EFE5DA] text-[#1A1410] rounded-t-[28px] sm:rounded-t-[36px] pt-12 pb-10 px-5"
                style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 700px' }}
            >
                <div className="relative overflow-hidden max-w-md mx-auto bg-[#F8F3ED] border border-[#E2D5C8] rounded-3xl p-7 sm:p-9 text-center shadow-sm">
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 400 320"
                        className="pointer-events-none absolute -top-6 -left-10 w-[340px] h-auto text-[#EAE0D5]"
                        fill="none"
                    >
                        <path d="M20 260C80 120 230 30 380 70" stroke="currentColor" strokeWidth="2" />
                    </svg>

                    <div className="relative z-10">
                        <h2 className="font-[family-name:var(--font-playfair-imersao)] text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#1A1410] mb-3">
                            Chegou a hora de elevar o seu{" "}
                            <span className="italic font-medium text-[#9E7B5F]">
                                nível na mesa.
                            </span>
                        </h2>

                        <p className="text-sm text-[#5C4E44] leading-relaxed mb-6 font-[family-name:var(--font-inter-imersao)]">
                            Garanta sua vaga na <strong className="text-[#1A1410]">Imersão Presencial VIP de 2 dias</strong> em Barueri - SP
                            por <strong className="text-[#1A1410]">R$ {INVESTIMENTO}</strong>. Vagas reduzidas para atendimento exclusivo.
                        </p>

                        <div className="space-y-3">
                            <CTAButton location="footer">
                                GARANTIR MINHA VAGA VIP
                            </CTAButton>
                            <WhatsAppButton location="footer" variant="light">
                                Conversar via WhatsApp
                            </WhatsAppButton>
                        </div>

                        <p className="text-[11px] text-[#6E5F53] mt-3 font-[family-name:var(--font-inter-imersao)]">
                            Pagamento seguro • Material incluso • Certificado reconhecido
                        </p>
                    </div>
                </div>

                {/* Footer Editorial Minimalista */}
                <footer className="max-w-md mx-auto mt-10 text-center">
                    <p className="font-[family-name:var(--font-playfair-imersao)] text-2xl font-semibold text-[#1A1410] leading-tight">
                        <span className="text-xs uppercase tracking-[0.2em] block font-[family-name:var(--font-inter-imersao)] font-medium text-[#6E5F53] mb-0.5">
                            Imersão Presencial
                        </span>
                        <span className="italic">Nail Designer VIP</span>
                    </p>

                    <p className="text-[#6E5F53] text-xs mt-4 mb-3 font-[family-name:var(--font-inter-imersao)]">
                        © {new Date().getFullYear()} Mariana Nails. Todos os direitos reservados.
                    </p>

                    <div className="flex flex-wrap justify-center items-center gap-2 text-xs text-[#6E5F53] font-[family-name:var(--font-inter-imersao)]">
                        <a href="#" className="py-1.5 px-2 text-[#6E5F53] hover:text-[#1A1410]">Termos de Uso</a>
                        <span aria-hidden="true">•</span>
                        <a href="#" className="py-1.5 px-2 text-[#6E5F53] hover:text-[#1A1410]">Política de Privacidade</a>
                        <span aria-hidden="true">•</span>
                        <a
                            id="btn-whatsapp-footer-imersao"
                            href={WHATSAPP_URL}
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
