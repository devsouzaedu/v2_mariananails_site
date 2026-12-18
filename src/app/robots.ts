import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/api/', '/plataforma/', '/obrigado', '/obrigado-cfr', '/obrigado-cutilagem', '/testev'],
            },
        ],
        sitemap: 'https://www.mariananails.com.br/sitemap.xml',
    };
}
