// Filtros antispam compartidos por los dos formularios.

const LINK = /https?:\/\/|www\./gi;
const LINK_MARKUP = /<a\s|\[url/i;

// Devuelve el móvil/fijo español en 9 dígitos, o null si no es válido.
export function normalizePhone(value) {
    if (typeof value !== 'string' || value.length > 20) return null;
    const digits = value.replace(/[\s.()/-]/g, '').replace(/^(\+|00)?34(?=\d{9}$)/, '');
    return /^[6-9]\d{8}$/.test(digits) ? digits : null;
}

// Un cliente puede escribir su email o enlazar una prenda; el spam suele meter varios enlaces.
export function isCleanText(value, { maxLength, maxLinks = 0 }) {
    return (
        typeof value === 'string' &&
        value.trim().length > 0 &&
        value.length <= maxLength &&
        !LINK_MARKUP.test(value) &&
        (value.match(LINK) || []).length <= maxLinks
    );
}

// El navegador siempre manda Origin en un POST; muchos bots no.
export function isSameOrigin(req) {
    try {
        const host = req.headers['x-forwarded-host'] || req.headers.host;
        return new URL(req.headers.origin).host === host;
    } catch {
        return false;
    }
}

// Campo oculto que una persona nunca ve: si llega relleno, es un bot.
export function isTrapFilled(body) {
    return Boolean(body?.contact_extra);
}
