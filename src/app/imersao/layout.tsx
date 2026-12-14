import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';

const playfairDisplay = Playfair_Display({
    subsets: ['latin'],
    style: ['normal', 'italic'],
    variable: '--font-playfair-imersao',
    display: 'swap',
    preload: true,
});

const interImersao = Inter({
    subsets: ['latin'],
    variable: '--font-inter-imersao',
    display: 'swap',
    preload: true,
});

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    themeColor: '#140F0B',
};

export const metadata: Metadata = {
    title: 'Imersão Presencial VIP Nail Designer | Mariana Nails & Gilmara Oliver',
    description:
        'Imersão presencial VIP de 2 dias em Barueri - SP com Mariana Nails e Gilmara Oliver. Domine alongamento, esmaltação em gel, nail art e precificação. Investimento: R$ 2.500,00.',
    openGraph: {
        title: 'Imersão Presencial VIP Nail Designer | Mariana Nails & Gilmara Oliver',
        description:
            '2 dias intensivos de imersão presencial VIP em Barueri - SP. Material e certificado inclusos. Investimento: R$ 2.500,00.',
        type: 'website',
        url: 'https://www.mariananails.com.br/imersao',
        locale: 'pt_BR',
    },
};

export default function ImersaoLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className={`${playfairDisplay.variable} ${interImersao.variable}`}>
            {children}
        </div>
    );
}
