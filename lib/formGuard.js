// Filtros antispam compartidos por los dos formularios.

const LINK_OR_CODE = /https?:|www\.|\[url|<[a-z/!]|\b[a-z0-9-]+\.(com|net|org|ru|info|xyz|top|io|shop|site|online|biz|cn)\b/i;

// Devuelve el móvil/fijo español en 9 dígitos, o null si no es válido.
export function normalizePhone(value) {
    if (typeof value !== 'string' || value.length > 20) return null;
    const digits = value.replace(/[\s.()-]/g, '').replace(/^(\+34|0034)/, '');
    return /^[6-9]\d{8}$/.test(digits) ? digits : null;
}

export function isCleanText(value, maxLength) {
    return (
        typeof value === 'string' &&
        value.trim().length > 0 &&
        value.length <= maxLength &&
        !LINK_OR_CODE.test(value)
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
