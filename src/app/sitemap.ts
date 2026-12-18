import type { MetadataRoute } from 'next';

const BASE_URL = 'https://www.mariananails.com.br';

const ROUTES: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
}> = [
    { path: '', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/imersao', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/cutilagem', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/cutilagem-avancada', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/cursos', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/cursos/especializacao', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/curso-nail-designer-barueri-presencial-mariananails-', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/curso_nail_design_do_zero_ao_profissional_mariana_nails', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/curso_nail_designer_do_zero', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/cfr', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/ebook', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/ebookguiado', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/fature-4000-com-unhas-em-2025', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/servicos', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/galeria', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/contato', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/links', changeFrequency: 'weekly', priority: 0.7 },
    { path: '/landing', changeFrequency: 'monthly', priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();

    return ROUTES.map(({ path, changeFrequency, priority }) => ({
        url: `${BASE_URL}${path}`,
        lastModified,
        changeFrequency,
        priority,
    }));
}
