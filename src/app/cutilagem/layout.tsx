import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import { CheckoutModalProvider } from './PreCheckoutModal';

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
    title: 'Método MCA — Formação em Cutilagem Avançada | Mariana Nails',
    description: 'Formação prática e completa em cutilagem avançada com acesso vitalício e certificado (digital e para impressão): domine corte contínuo, cutilagem combinada e com cera por 3x de R$ 34,74 (ou R$ 97,90 à vista).',
    openGraph: {
        title: 'Método MCA — Formação em Cutilagem Avançada | Mariana Nails',
        description: 'Domine a cutilagem funda, limpa e sem cortes com acesso vitalício e certificado digital + versão para impressão. Acesso imediato por 3x de R$ 34,74 ou R$ 97,90 à vista.',
        type: 'website',
        url: 'https://mariananails.com.br/cutilagem',
        locale: 'pt_BR',
    },
};

export default function CutilagemLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className={`${playfairDisplay.variable} ${interCutilagem.variable}`}>
            <CheckoutModalProvider>
                {children}
            </CheckoutModalProvider>
        </div>
    );
}
