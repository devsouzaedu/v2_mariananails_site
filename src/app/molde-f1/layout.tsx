import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import { CheckoutModalProvider } from './PreCheckoutModal';

const playfairDisplay = Playfair_Display({
    subsets: ['latin'],
    style: ['normal', 'italic'],
    variable: '--font-playfair-molde-f1',
    display: 'swap',
    preload: true,
});

const interMoldeF1 = Inter({
    subsets: ['latin'],
    variable: '--font-inter-molde-f1',
    display: 'swap',
    preload: true,
});

const CANONICAL_URL = 'https://www.mariananails.com.br/molde-f1';

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    themeColor: '#140F0B',
};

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

export default function MoldeF1Layout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className={`${playfairDisplay.variable} ${interMoldeF1.variable}`}>
            <CheckoutModalProvider>
                {children}
            </CheckoutModalProvider>
        </div>
    );
}
