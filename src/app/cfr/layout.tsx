import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Código da Fibra Realista (CFR) | Mariana Nails',
    description: 'Aprenda alongamento em fibra de vidro com acabamento natural e realista: anatomia, formatos amendoado e quadrado com Mariana Nails.',
    openGraph: {
        title: 'Código da Fibra Realista (CFR) | Mariana Nails',
        description: 'Descubra o método que vai te ensinar a fazer alongamentos em fibra de vidro com acabamento natural e realista. Por apenas 3x de R$5,09.',
        type: 'website',
        url: 'https://mariananails.com.br/cfr',
        locale: 'pt_BR',
    },
};

export default function CFRLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
