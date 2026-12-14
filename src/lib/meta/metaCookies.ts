const FBC_MAX_AGE_SECONDS = 7776000; // 90 dias
const PROD_ROOT_DOMAIN = '.mariananails.com.br';

function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof document !== 'undefined';
}

export function getCookie(name: string): string | null {
  if (!isBrowser()) return null;
  const cookies = document.cookie ? document.cookie.split('; ') : [];
  const prefix = `${name}=`;
  for (const item of cookies) {
    if (item.startsWith(prefix)) {
      return decodeURIComponent(item.slice(prefix.length)) || null;
    }
  }
  return null;
}

function extractFbclidFromFbc(fbc: string | null): string | null {
  if (!fbc) return null;
  // Formato oficial Meta: fb.1.<timestamp>.<fbclid>
  const parts = fbc.split('.');
  if (parts.length < 4) return null;
  return parts.slice(3).join('.') || null;
}

function getCookieDomainAttribute(): string {
  if (!isBrowser()) return '';
  const hostname = window.location.hostname.toLowerCase();
  if (hostname === 'mariananails.com.br' || hostname.endsWith('.mariananails.com.br')) {
    return `; domain=${PROD_ROOT_DOMAIN}`;
  }
  return '';
}

/**
 * Sincroniza o cookie `_fbc` caso `fbclid` esteja presente na URL atual
 * e o cookie ainda não exista ou o `fbclid` tenha mudado.
 */
export function syncMetaFbcCookie(): string | null {
  if (!isBrowser()) return null;

  const searchParams = new URLSearchParams(window.location.search);
  const fbclid = searchParams.get('fbclid')?.trim();
  const existingFbc = getCookie('_fbc');

  if (!fbclid) {
    return existingFbc;
  }

  const existingFbclid = extractFbclidFromFbc(existingFbc);
  if (existingFbc && existingFbclid === fbclid) {
    return existingFbc;
  }

  const newFbc = `fb.1.${Date.now()}.${fbclid}`;
  const domainAttr = getCookieDomainAttribute();
  document.cookie = `_fbc=${encodeURIComponent(newFbc)}; max-age=${FBC_MAX_AGE_SECONDS}; path=/; SameSite=Lax${domainAttr}`;

  return newFbc;
}

/**
 * Retorna os cookies de atribuição da Meta (`_fbc` e `_fbp`).
 */
export function getMetaCookies(): { fbc: string | null; fbp: string | null } {
  return {
    fbc: getCookie('_fbc'),
    fbp: getCookie('_fbp'),
  };
}
