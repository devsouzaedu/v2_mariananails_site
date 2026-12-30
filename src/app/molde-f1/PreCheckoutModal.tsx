"use client";

import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { generateEventId } from '@/lib/meta/metaIds';
import { getMetaCookies, syncMetaFbcCookie } from '@/lib/meta/metaCookies';

const CHECKOUT_URL = "https://pay.hubla.com.br/nmyzWHZYUaKMhf5eD3sP";
const PRODUCT_VALUE = 97.90;
const PRODUCT_CURRENCY = "BRL";
const LEAD_STORAGE_KEY = "mn_lead_data";
const REDIRECT_DELAY_MS = 500;

const URL_PASSTHROUGH_PARAMS = [
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_content',
    'utm_term',
    'fbclid',
    'gclid',
    'utm_id',
    'src',
    'sck',
];

interface StoredLeadData {
    email?: string;
    phone?: string;
    fbc?: string | null;
    fbp?: string | null;
    updatedAt?: string;
}

interface CheckoutModalContextValue {
    openCheckoutModal: (location?: string) => void;
}

const CheckoutModalContext = createContext<CheckoutModalContextValue | null>(null);

export function useCheckoutModal() {
    const ctx = useContext(CheckoutModalContext);
    if (!ctx) {
        throw new Error('useCheckoutModal must be used within CheckoutModalProvider');
    }
    return ctx;
}

function stripBrazilDdi(digits: string): string {
    if (digits.startsWith('55') && (digits.length === 12 || digits.length === 13)) {
        return digits.slice(2);
    }
    return digits.slice(0, 11);
}

function formatBrazilPhone(value: string): string {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    if (!digits) return '';
    if (digits.length <= 2) return `(${digits}`;
    if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
}

function normalizePhoneWithDdi(value: string): string {
    const digits = value.replace(/\D/g, '');
    if (digits.startsWith('55') && (digits.length === 12 || digits.length === 13)) {
        return digits;
    }
    return `55${digits}`;
}

function isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

function isValidBrazilPhone(phone: string): boolean {
    const digits = phone.replace(/\D/g, '');
    return digits.length === 10 || digits.length === 11;
}

function readStoredLead(): { email: string; phone: string } {
    if (typeof window === 'undefined') return { email: '', phone: '' };
    try {
        const raw = window.localStorage.getItem(LEAD_STORAGE_KEY);
        if (!raw) return { email: '', phone: '' };
        const parsed = JSON.parse(raw) as StoredLeadData;
        const email = typeof parsed.email === 'string' ? parsed.email.trim().toLowerCase() : '';
        const rawDigits = typeof parsed.phone === 'string' ? parsed.phone.replace(/\D/g, '') : '';
        const phone = rawDigits ? formatBrazilPhone(stripBrazilDdi(rawDigits)) : '';
        return { email, phone };
    } catch {
        return { email: '', phone: '' };
    }
}

export function CheckoutModalProvider({ children }: { children: React.ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [errors, setErrors] = useState<{ email?: string; phone?: string }>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const emailInputRef = useRef<HTMLInputElement>(null);
    const phoneInputRef = useRef<HTMLInputElement>(null);
    const redirectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Sincroniza o cookie _fbc na montagem da rota /molde-f1
    useEffect(() => {
        syncMetaFbcCookie();
    }, []);

    // Limpa timer pendente caso o componente seja desmontado
    useEffect(() => {
        return () => {
            if (redirectTimerRef.current) {
                clearTimeout(redirectTimerRef.current);
            }
        };
    }, []);

    const closeModal = useCallback(() => {
        if (isSubmitting) return;
        setIsOpen(false);
    }, [isSubmitting]);

    const openCheckoutModal = useCallback(() => {
        const stored = readStoredLead();
        setEmail(stored.email);
        setPhone(stored.phone);
        setErrors({});
        setIsSubmitting(false);
        setIsOpen(true);
    }, []);

    // Lock scroll + foco automático no primeiro campo vazio ao abrir
    useEffect(() => {
        if (!isOpen) {
            document.body.style.overflow = '';
            return;
        }

        document.body.style.overflow = 'hidden';

        const frame = requestAnimationFrame(() => {
            if (!email.trim()) {
                emailInputRef.current?.focus();
            } else if (!phone.trim()) {
                phoneInputRef.current?.focus();
            } else {
                emailInputRef.current?.focus();
            }
        });

        return () => {
            cancelAnimationFrame(frame);
            document.body.style.overflow = '';
        };
        // intencionalmente depende apenas de isOpen para focar na abertura
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen]);

    // Fechar com ESC
    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                closeModal();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, closeModal]);

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const formatted = formatBrazilPhone(e.target.value);
        setPhone(formatted);
        if (errors.phone) {
            setErrors((prev) => ({ ...prev, phone: undefined }));
        }
    };

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
        if (errors.email) {
            setErrors((prev) => ({ ...prev, email: undefined }));
        }
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isSubmitting) return;

        const nextErrors: { email?: string; phone?: string } = {};
        if (!isValidEmail(email)) {
            nextErrors.email = 'Informe um e-mail válido.';
        }
        if (!isValidBrazilPhone(phone)) {
            nextErrors.phone = 'Informe um WhatsApp válido com DDD (10 ou 11 dígitos).';
        }

        if (nextErrors.email || nextErrors.phone) {
            setErrors(nextErrors);
            if (nextErrors.email) {
                emailInputRef.current?.focus();
            } else if (nextErrors.phone) {
                phoneInputRef.current?.focus();
            }
            return;
        }

        setIsSubmitting(true);

        const normalizedEmail = email.trim().toLowerCase();
        const normalizedPhone = normalizePhoneWithDdi(phone);
        const eventId = generateEventId();
        const { fbc, fbp } = getMetaCookies();

        // Salvar no localStorage (mn_lead_data)
        try {
            const leadPayload: StoredLeadData = {
                email: normalizedEmail,
                phone: normalizedPhone,
                fbc,
                fbp,
                updatedAt: new Date().toISOString(),
            };
            window.localStorage.setItem(LEAD_STORAGE_KEY, JSON.stringify(leadPayload));
        } catch {
            // Ignora erro de quota/privacidade no localStorage
        }

        // Disparo no dataLayer
        const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
        w.dataLayer = w.dataLayer || [];
        w.dataLayer.push({
            event: 'lead_checkout_molde_f1',
            event_id: eventId,
            user_data: {
                email: normalizedEmail,
                phone: normalizedPhone,
                fbc,
                fbp,
            },
            value: PRODUCT_VALUE,
            currency: PRODUCT_CURRENCY,
        });

        // Construir URL final do checkout da Hubla
        const finalUrl = new URL(CHECKOUT_URL);
        const currentParams = new URLSearchParams(window.location.search);
        for (const key of URL_PASSTHROUGH_PARAMS) {
            const value = currentParams.get(key);
            if (value) {
                finalUrl.searchParams.set(key, value);
            }
        }
        finalUrl.searchParams.set('email', normalizedEmail);
        finalUrl.searchParams.set('phone', normalizedPhone);
        if (fbc) finalUrl.searchParams.set('fbc', fbc);
        if (fbp) finalUrl.searchParams.set('fbp', fbp);

        // Redirecionar após delay de 500ms para concluir o envio GTM/GA4 Server-Side
        redirectTimerRef.current = setTimeout(() => {
            window.location.href = finalUrl.toString();
        }, REDIRECT_DELAY_MS);
    };

    return (
        <CheckoutModalContext.Provider value={{ openCheckoutModal }}>
            {children}

            {isOpen && (
                <div
                    className="fixed inset-0 z-[9999] flex items-center justify-center p-4 animate-modal-fade"
                    onClick={closeModal}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="pre-checkout-modal-title"
                >
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

                    <div
                        className="relative z-10 w-full max-w-md rounded-2xl bg-[#1E1712] border border-[#3B2E24] border-t-2 border-t-[#C9AA8E]/70 shadow-[0_24px_60px_rgba(0,0,0,0.75)] p-6 sm:p-7 text-[#FAF6F0] animate-modal-slide"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={closeModal}
                            disabled={isSubmitting}
                            className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#140F0B]/85 hover:bg-white/15 text-[#CFC5BB] hover:text-white flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50"
                            aria-label="Fechar"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <div className="pr-8">
                            <h2
                                id="pre-checkout-modal-title"
                                className="font-[family-name:var(--font-playfair-molde-f1)] text-2xl sm:text-[26px] font-bold leading-snug text-[#FAF6F0]"
                            >
                                Falta só 1 passo para liberar seu acesso
                            </h2>
                            <p className="text-sm text-[#CFC5BB] leading-relaxed mt-2 font-[family-name:var(--font-inter-molde-f1)]">
                                Informe seu melhor e-mail e WhatsApp para enviarmos o acesso imediato às 4 aulas práticas + e-book bônus após o pagamento.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                            <div>
                                <label
                                    htmlFor="lead-email"
                                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#D8BFA8] mb-1.5 font-[family-name:var(--font-inter-molde-f1)]"
                                >
                                    E-mail
                                </label>
                                <input
                                    ref={emailInputRef}
                                    id="lead-email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    inputMode="email"
                                    required
                                    value={email}
                                    onChange={handleEmailChange}
                                    placeholder="seuemail@exemplo.com"
                                    className={`w-full rounded-xl bg-[#140F0B] border px-4 py-3 text-sm sm:text-base text-[#FAF6F0] placeholder:text-[#7D7166] outline-none transition-colors font-[family-name:var(--font-inter-molde-f1)] ${
                                        errors.email
                                            ? 'border-[#E11D48] focus:border-[#E11D48]'
                                            : 'border-[#3B2E24] focus:border-[#C9AA8E]'
                                    }`}
                                />
                                {errors.email && (
                                    <p className="mt-1.5 text-xs text-[#FB7185] font-[family-name:var(--font-inter-molde-f1)]">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="lead-phone"
                                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#D8BFA8] mb-1.5 font-[family-name:var(--font-inter-molde-f1)]"
                                >
                                    WhatsApp / Telefone
                                </label>
                                <input
                                    ref={phoneInputRef}
                                    id="lead-phone"
                                    name="phone"
                                    type="tel"
                                    autoComplete="tel-national"
                                    inputMode="numeric"
                                    required
                                    value={phone}
                                    onChange={handlePhoneChange}
                                    placeholder="(11) 99999-9999"
                                    className={`w-full rounded-xl bg-[#140F0B] border px-4 py-3 text-sm sm:text-base text-[#FAF6F0] placeholder:text-[#7D7166] outline-none transition-colors font-[family-name:var(--font-inter-molde-f1)] ${
                                        errors.phone
                                            ? 'border-[#E11D48] focus:border-[#E11D48]'
                                            : 'border-[#3B2E24] focus:border-[#C9AA8E]'
                                    }`}
                                />
                                {errors.phone && (
                                    <p className="mt-1.5 text-xs text-[#FB7185] font-[family-name:var(--font-inter-molde-f1)]">
                                        {errors.phone}
                                    </p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="
                                    w-full min-h-[54px] mt-1
                                    bg-gradient-to-b from-[#00C863] to-[#00994B]
                                    hover:from-[#00D66B] hover:to-[#00A853]
                                    active:scale-[0.99]
                                    disabled:opacity-75 disabled:cursor-wait
                                    text-white font-extrabold text-[13px] sm:text-[15px]
                                    py-3.5 px-5 rounded-xl
                                    border-t border-[#5EEAD4]/40
                                    shadow-[0_10px_28px_rgba(0,184,92,0.32)]
                                    transition-all duration-200
                                    uppercase tracking-[0.06em] leading-tight
                                    cursor-pointer
                                    font-[family-name:var(--font-inter-molde-f1)]
                                "
                            >
                                {isSubmitting ? 'REDIRECIONANDO PARA O PAGAMENTO...' : 'IR PARA O PAGAMENTO SEGURO →'}
                            </button>

                            <p className="text-center text-[11px] sm:text-xs text-[#9D9287] font-[family-name:var(--font-inter-molde-f1)]">
                                Seus dados estão protegidos • Acesso enviado imediatamente
                            </p>
                        </form>
                    </div>
                </div>
            )}
        </CheckoutModalContext.Provider>
    );
}
