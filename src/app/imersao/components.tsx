"use client";
import React, { useState, useEffect } from 'react';

// ============================================
// CONFIGURAÇÕES
// ============================================
export const CHECKOUT_URL = "https://hub.la/r/xxSjRNqIbWOrKe4Z8bFu";
export const WHATSAPP_URL =
    "https://wa.me/5511944598264?text=Oi!%20Gostaria%20de%20saber%20mais%20sobre%20a%20Imers%C3%A3o%20VIP%20de%202%20dias%20em%20Barueri";

const TRACKED_PARAMS = [
    'fbclid',
    'gclid',
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_content',
    'utm_term',
    'utm_id',
    'src',
    'sck',
];

function useUrlWithParams(baseUrl: string) {
    const [url, setUrl] = useState(baseUrl);

    useEffect(() => {
        const searchParams = new URLSearchParams(window.location.search);
        const paramsToAppend = new URLSearchParams();
        for (const key of TRACKED_PARAMS) {
            const value = searchParams.get(key);
            if (value) {
                paramsToAppend.set(key, value);
            }
        }
        const queryString = paramsToAppend.toString();
        if (queryString) {
            setUrl(`${baseUrl}${baseUrl.includes('?') ? '&' : '?'}${queryString}`);
        }
    }, [baseUrl]);

    return url;
}

// Header de Urgência fixo no topo no estilo editorial da rota /cutilagem
export function UrgencyHeader() {
    const [time, setTime] = useState({ minutes: 14, seconds: 59 });

    useEffect(() => {
        const timer = setInterval(() => {
            setTime((prev) => {
                if (prev.seconds > 0) {
                    return { ...prev, seconds: prev.seconds - 1 };
                } else if (prev.minutes > 0) {
                    return { minutes: prev.minutes - 1, seconds: 59 };
                }
                return { minutes: 14, seconds: 59 };
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const segments = [
        { value: '00', label: 'DIAS' },
        { value: '00', label: 'HORAS' },
        { value: String(time.minutes).padStart(2, '0'), label: 'MIN' },
        { value: String(time.seconds).padStart(2, '0'), label: 'SEG' },
    ];

    return (
        <header className="sticky top-0 z-40 bg-gradient-to-b from-[#B30A0F] to-[#8F060A] text-white py-2 px-3 border-b border-white/15 shadow-lg">
            <div className="max-w-3xl mx-auto flex flex-col items-center justify-center text-center">
                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-white/95 leading-tight mb-1 font-[family-name:var(--font-inter-imersao)]">
                    IMERSÃO PRESENCIAL VIP • VAGAS LIMITADAS:
                </p>
                <div
                    className="flex items-baseline justify-center tabular-nums"
                    aria-label="Tempo restante da oferta"
                >
                    {segments.map((seg, idx) => (
                        <React.Fragment key={seg.label}>
                            {idx > 0 && (
                                <span
                                    aria-hidden="true"
                                    className="mx-2 sm:mx-3 text-white/75 text-sm sm:text-base font-normal self-center"
                                >
                                    :
                                </span>
                            )}
                            <span className="inline-flex items-baseline">
                                <span className="font-[family-name:var(--font-playfair-imersao)] text-xl sm:text-2xl font-bold tracking-tight text-white leading-none">
                                    {seg.value}
                                </span>
                                <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] text-white/90 ml-1 font-[family-name:var(--font-inter-imersao)]">
                                    {seg.label}
                                </span>
                            </span>
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </header>
    );
}

// Botão CTA principal verde com seta em círculo branco (padrão /cutilagem)
export function CTAButton({
    children,
    className = "",
    location = "hero",
}: {
    children: React.ReactNode;
    className?: string;
    location?: string;
}) {
    const checkoutUrl = useUrlWithParams(CHECKOUT_URL);

    return (
        <a
            id={`btn-garanta-vaga-imersao-${location}`}
            href={checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`
                group relative flex items-center justify-between gap-3 w-full min-h-[56px]
                bg-gradient-to-b from-[#00C863] to-[#00994B]
                hover:from-[#00D66B] hover:to-[#00A853]
                active:scale-[0.99]
                text-white hover:text-white font-extrabold text-[13px] sm:text-[15px]
                py-3.5 px-5 sm:px-7 rounded-xl
                border-t border-[#5EEAD4]/40
                shadow-[0_10px_28px_rgba(0,184,92,0.32)]
                transition-all duration-200
                uppercase tracking-[0.06em] leading-tight
                font-[family-name:var(--font-inter-imersao)]
                ${className}
            `}
        >
            <span className="flex-1 text-center pl-6 sm:pl-8">{children}</span>
            <span
                aria-hidden="true"
                className="w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0 text-[#00994B] shadow-sm transition-transform duration-200 group-hover:translate-x-0.5"
            >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
            </span>
        </a>
    );
}

// Botão secundário WhatsApp no padrão editorial
export function WhatsAppButton({
    children,
    className = "",
    location = "hero",
    variant = "dark",
}: {
    children: React.ReactNode;
    className?: string;
    location?: string;
    variant?: "dark" | "light";
}) {
    const baseStyle =
        variant === "light"
            ? "bg-[#EFE5DA] hover:bg-[#E6D8C8] text-[#1A1410] border border-[#C9B6A3]"
            : "bg-[#1E1712] hover:bg-[#2A2019] text-[#FAF6F0] border border-[#4A3A2E]";

    return (
        <a
            id={`btn-whatsapp-imersao-${location}`}
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`
                flex items-center justify-center gap-2.5 w-full min-h-[50px]
                py-3 px-5 rounded-xl
                font-semibold text-xs sm:text-sm uppercase tracking-[0.08em]
                transition-all duration-200
                font-[family-name:var(--font-inter-imersao)]
                ${baseStyle}
                ${className}
            `}
        >
            <svg className="w-4 h-4 text-[#25D366] flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.85 9.85 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.46-4.44 9.88-9.9 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
            </svg>
            <span>{children}</span>
        </a>
    );
}
