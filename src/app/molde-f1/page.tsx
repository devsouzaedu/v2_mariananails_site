import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

const CANONICAL_URL = 'https://www.mariananails.com.br/molde-f1';
const CHECKOUT_URL = 'https://pay.hubla.com.br/nmyzWHZYUaKMhf5eD3sP';

export const metadata: Metadata = {
    title: 'Arquitetura do Molde F1 — Curso Online | Mariana Nails',
    description:
        'Domine a Arquitetura do Molde F1 com Mariana Nails: 4 aulas práticas passo a passo + 1 e-book bônus para construir unhas com curvatura, simetria, apex perfeito e acabamento profissional.',
    keywords: [
        'Arquitetura do Molde F1',
        'Curso Molde F1',
        'Molde F1 Mariana Nails',
        'Alongamento no Molde F1',
        'Curso de Nail Design Online',
        'Mariana Nails',
    ],
    alternates: {
        canonical: CANONICAL_URL,
    },
    openGraph: {
        title: 'Arquitetura do Molde F1 — Curso Online | Mariana Nails',
        description:
            '4 aulas práticas + 1 e-book bônus para dominar a arquitetura, curvatura e estrutura no Molde F1 com a instrutora Master Mariana Nails.',
        type: 'website',
        url: CANONICAL_URL,
        locale: 'pt_BR',
        siteName: 'Mariana Nails',
        images: [
            {
                url: 'https://www.mariananails.com.br/images/unhas_mariananails_barueri%20(5).webp',
                width: 1200,
                height: 630,
                alt: 'Arquitetura do Molde F1 — Mariana Nails',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Arquitetura do Molde F1 — Curso Online | Mariana Nails',
        description:
            '4 aulas práticas + 1 e-book bônus para dominar o alongamento no Molde F1 com Mariana Nails.',
    },
};

const AULAS = [
    {
        numero: '01',
        titulo: 'Anatomia da Unha e Escolha do Molde F1 Ideal',
        descricao:
            'Como analisar a lâmina natural, selecionar a numeração exata do molde F1 para cada dedo e evitar descolamentos laterais.',
    },
    {
        numero: '02',
        titulo: 'Preparação Química e Mecânica para Máxima Aderência',
        descricao:
            'Passo a passo de higienização, remoção de oleosidade e aplicação correta dos preparadores para garantir durabilidade sem infiltrações.',
    },
    {
        numero: '03',
        titulo: 'Controle de Produto, Apex e Arquitetura Estrutural',
        descricao:
            'Quantidade exata de gel ou acrílico no molde, posicionamento sem bolhas, construção de ponto de tensão (apex) e curvatura simétrica.',
    },
    {
        numero: '04',
        titulo: 'Desmolde, Lixamento Técnico e Acabamento de Alto Padrão',
        descricao:
            'Tempo ideal de cabine, remoção limpa do molde F1, nivelamento da área da cutícula sem degrau e acabamento natural de salão.',
    },
];

const FAQS = [
    {
        pergunta: 'O que está incluído no curso Arquitetura do Molde F1?',
        resposta:
            'O curso Arquitetura do Molde F1 da Mariana Nails inclui 4 aulas práticas completas e objetivas em vídeo, além de 1 e-book bônus exclusivo para consulta rápida em mesa.',
    },
    {
        pergunta: 'O curso Arquitetura do Molde F1 é online? Como recebo o acesso?',
        resposta:
            'Sim, o curso é 100% online. Logo após a confirmação do pagamento pela Hubla, você recebe acesso imediato à plataforma para assistir às 4 aulas práticas e baixar o e-book bônus.',
    },
    {
        pergunta: 'Para quem o curso Arquitetura do Molde F1 é indicado?',
        resposta:
            'É indicado tanto para nail designers iniciantes que desejam aprender a técnica do Molde F1 com base arquitetônica correta quanto para profissionais que já atendem e querem eliminar degraus na cutícula, bolhas e descolamentos.',
    },
    {
        pergunta: 'Quem é a instrutora do curso?',
        resposta:
            'A instrutora é Mariana Nails, instrutora Master especialista em nail design, fibra de vidro, Molde F1, Molde Russo e cutilagem avançada, com mais de 500 alunas formadas.',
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

export default function MoldeF1Page() {
    return (
        <div className="min-h-screen overflow-x-hidden bg-[#0a0a0a] text-[#FAF6F0] font-[family-name:var(--font-poppins)]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Faixa Superior */}
            <div className="bg-[#D4AF37] text-[#0a0a0a] text-center py-2.5 px-4 text-xs sm:text-sm font-bold uppercase tracking-wider font-[family-name:var(--font-montserrat)]">
                Curso Online • 4 Aulas Práticas + 1 E-book Bônus • Acesso Imediato
            </div>

            {/* Hero */}
            <header className="relative px-5 pt-12 pb-16 sm:pt-16 sm:pb-20 overflow-hidden bg-gradient-to-b from-[#0a0a0a] via-[#12100e] to-[#0a0a0a]">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[540px] h-[380px] bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.18)_0%,rgba(10,10,10,0)_70%)]"
                />

                <div className="max-w-4xl mx-auto relative z-10 text-center">
                    <span className="inline-block bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full px-4 py-1.5 text-xs text-[#D4AF37] uppercase tracking-widest font-semibold mb-5">
                        Especialização Online • Mariana Nails
                    </span>

                    <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mb-5 font-[family-name:var(--font-montserrat)] leading-tight">
                        Arquitetura do{' '}
                        <span className="bg-gradient-to-r from-[#D4AF37] via-[#F4E4BC] to-[#D4AF37] bg-clip-text text-transparent">
                            Molde F1
                        </span>
                    </h1>

                    <p className="text-base sm:text-xl text-gray-300 max-w-2xl mx-auto mb-8 leading-relaxed">
                        Domine a construção arquitetônica no Molde F1 com{' '}
                        <strong className="text-white">4 aulas práticas</strong> diretas ao ponto{' '}
                        <strong className="text-white">+ 1 e-book bônus</strong> para entregar alongamentos simétricos, resistentes e sem degrau na cutícula.
                    </p>

                    <div className="relative max-w-xl mx-auto mb-8 rounded-2xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl shadow-[#D4AF37]/10 aspect-[16/10]">
                        <Image
                            src="/images/unhas_mariananails_barueri (5).webp"
                            alt="Resultado de alongamento com Arquitetura do Molde F1 por Mariana Nails"
                            fill
                            priority
                            className="object-cover"
                        />
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a
                            href={CHECKOUT_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#22C55E] hover:bg-[#16A34A] text-white font-black uppercase tracking-wide py-4 px-8 rounded-full shadow-lg shadow-[#22C55E]/25 transition-all duration-300 hover:scale-[1.02] text-sm sm:text-base font-[family-name:var(--font-montserrat)]"
                        >
                            Garantir Minha Vaga Agora
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </a>
                    </div>

                    <p className="mt-3 text-xs sm:text-sm text-gray-400">
                        Pagamento seguro pela Hubla • Acesso imediato às 4 aulas práticas + e-book bônus
                    </p>
                </div>
            </header>

            {/* Conteúdo: 4 Aulas Práticas + 1 E-book Bônus */}
            <section className="py-14 sm:py-20 px-5 bg-[#111111] border-t border-b border-white/5">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold mb-2">
                            Grade Completa do Curso
                        </p>
                        <h2 className="text-2xl sm:text-4xl font-black uppercase text-white font-[family-name:var(--font-montserrat)]">
                            O que você recebe no Arquitetura do Molde F1
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
                        {AULAS.map((aula) => (
                            <article
                                key={aula.numero}
                                className="rounded-2xl bg-[#0a0a0a] border border-gray-800 hover:border-[#D4AF37]/40 p-6 transition-colors"
                            >
                                <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-2">
                                    Aula Prática {aula.numero}
                                </span>
                                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 font-[family-name:var(--font-montserrat)]">
                                    {aula.titulo}
                                </h3>
                                <p className="text-sm text-gray-400 leading-relaxed">
                                    {aula.descricao}
                                </p>
                            </article>
                        ))}
                    </div>

                    {/* E-book Bônus */}
                    <div className="rounded-2xl bg-gradient-to-br from-[#1a1610] to-[#0d0c0a] border border-[#D4AF37]/40 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                        <div>
                            <span className="inline-block bg-[#D4AF37] text-[#0a0a0a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
                                Bônus Exclusivo Incluso
                            </span>
                            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 font-[family-name:var(--font-montserrat)]">
                                + 1 E-book Bônus: Guia Rápido de Arquitetura no Molde F1
                            </h3>
                            <p className="text-sm text-gray-300 leading-relaxed max-w-2xl">
                                Material de apoio ilustrado para consultar medidas, escolha de numeração do molde, controle de quantidade de produto e checklist de acabamento direto na sua mesa de atendimento.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Sobre a Instrutora */}
            <section className="py-14 sm:py-16 px-5 bg-[#0a0a0a]">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-2xl sm:text-3xl font-black uppercase text-white mb-4 font-[family-name:var(--font-montserrat)]">
                        Aprenda com <span className="text-[#D4AF37]">Mariana Nails</span>
                    </h2>
                    <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-8">
                        Instrutora Master especialista em nail design, alongamento na fibra de vidro, Molde F1, Molde Russo e cutilagem avançada. Mais de 8 anos de experiência prática e mais de 500 alunas formadas com método direto, aplicável e focado em resultado de salão.
                    </p>
                    <a
                        href={CHECKOUT_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-3 bg-[#D4AF37] hover:bg-[#e5c158] text-[#0a0a0a] font-black uppercase tracking-wide py-4 px-8 rounded-full shadow-lg transition-all duration-300 hover:scale-[1.02] text-sm sm:text-base font-[family-name:var(--font-montserrat)]"
                    >
                        Acessar Arquitetura do Molde F1
                    </a>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-14 sm:py-16 px-5 bg-[#111111] border-t border-white/5">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-2xl sm:text-3xl font-black uppercase text-center text-white mb-8 font-[family-name:var(--font-montserrat)]">
                        Perguntas Frequentes
                    </h2>
                    <div className="space-y-4">
                        {FAQS.map((item) => (
                            <details
                                key={item.pergunta}
                                className="group rounded-2xl bg-[#0a0a0a] border border-gray-800 px-5 py-4"
                            >
                                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-white text-sm sm:text-base">
                                    <span>{item.pergunta}</span>
                                    <span className="text-[#D4AF37] text-xl leading-none transition-transform duration-200 group-open:rotate-45" aria-hidden="true">
                                        +
                                    </span>
                                </summary>
                                <p className="mt-3 text-xs sm:text-sm text-gray-400 leading-relaxed">
                                    {item.resposta}
                                </p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-[#0a0a0a] border-t border-white/10 py-8 px-5 text-center text-xs text-gray-500">
                <p className="mb-3">© {new Date().getFullYear()} Mariana Nails. Todos os direitos reservados.</p>
                <div className="flex flex-wrap justify-center gap-4">
                    <Link href="/cursos" className="hover:text-[#D4AF37] transition-colors">
                        Ver todos os cursos
                    </Link>
                    <Link href="/cutilagem" className="hover:text-[#D4AF37] transition-colors">
                        Manual de Cutilagem Avançada
                    </Link>
                    <a
                        href="https://wa.me/5511944598264"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#D4AF37] transition-colors"
                    >
                        Suporte via WhatsApp
                    </a>
                </div>
            </footer>
        </div>
    );
}
