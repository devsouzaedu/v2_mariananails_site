import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';

const playfairDisplay = Playfair_Display({
    subsets: ['latin'],
    style: ['normal', 'italic'],
    variable: '--font-playfair-cutilagem',
    display: 'swap',
    preload: true,
});

const interCutilagem = Inter({
    subsets: ['latin'],
    variable: '--font-inter-cutilagem',
    display: 'swap',
    preload: true,
});

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    themeColor: '#140F0B',
};

export const metadata: Metadata = {
    title: 'Parabéns! Acesso ao Grupo VIP | Manual de Cutilagem Avançada - Mariana Nails',
    description: 'Compra confirmada! Entre agora no grupo exclusivo do WhatsApp da Mariana Nails para receber conteúdos semanais gratuitos.',
    robots: {
        index: false,
        follow: false,
    },
};

export default function ObrigadoCutilagemLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className={`${playfairDisplay.variable} ${interCutilagem.variable}`}>
            {children}
        </div>
    );
}
