/** Strict authoring policy. The display sanitizer separately protects untrusted rendering. */
export const INLINE_ELEMENTS: ReadonlySet<string> = new Set([
    'a',
    'abbr',
    'b',
    'bdi',
    'bdo',
    'br',
    'cite',
    'code',
    'del',
    'dfn',
    'em',
    'i',
    'ins',
    'kbd',
    'mark',
    'q',
    's',
    'samp',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'time',
    'u',
    'var',
    'wbr',
]);
export function validSlideUrl(value: string, allowContact = false): boolean {
    if (
        !value ||
        /[\s\u0085\\]/u.test(value) ||
        Array.from(value).some((char) => {
            const codePoint = char.codePointAt(0);
            return codePoint !== undefined && (codePoint < 32 || codePoint === 127);
        }) ||
        value.startsWith('//')
    )
        return false;
    const scheme = /^([a-z][a-z\d+.-]*):/i.exec(value)?.[1]?.toLowerCase();
    if (!scheme) return value.startsWith('/') || value.startsWith('#');
    if (allowContact && (scheme === 'mailto' || scheme === 'tel'))
        return !value.slice(scheme.length + 1).startsWith('//') && value.length > scheme.length + 1;
    if (
        (scheme !== 'http' && scheme !== 'https') ||
        !/^https?:\/\//i.test(value) ||
        value
            .slice(value.indexOf('://') + 3)
            .split(/[/?#]/, 1)[0]
            ?.includes('@')
    )
        return false;
    try {
        const url = new URL(value);
        return Boolean(url.hostname) && !url.username && !url.password;
    } catch {
        return false;
    }
}
function decoded(value: string): string {
    const textarea = document.createElement('textarea');
    textarea.innerHTML = value;
    return textarea.value;
}
function validAttributes(tag: string, source: string): boolean {
    const allowed = new Set([
        'title',
        'lang',
        'dir',
        ...(tag === 'a'
            ? ['href', 'target', 'rel']
            : tag === 'q'
              ? ['cite']
              : tag === 'time'
                ? ['datetime']
                : []),
    ]);
    const names = new Set<string>();
    const attributes = /\s+([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/y;
    let offset = 0;
    while (source.slice(offset).trim()) {
        attributes.lastIndex = offset;
        const match = attributes.exec(source);
        if (!match) return false;
        offset = attributes.lastIndex;
        const name = match[1]!.toLowerCase();
        const raw = match[2] ?? match[3] ?? match[4];
        if (!allowed.has(name) || names.has(name) || raw === undefined) return false;
        names.add(name);
        const value = decoded(raw);
        if (
            Array.from(value).length > 2048 ||
            (name === 'href' && !validSlideUrl(value, true)) ||
            (name === 'cite' && !validSlideUrl(value)) ||
            (name === 'dir' && !['ltr', 'rtl', 'auto'].includes(value)) ||
            (name === 'target' && !['_self', '_blank'].includes(value)) ||
            (name === 'rel' && value !== 'noopener noreferrer')
        )
            return false;
    }
    return true;
}
/** Tokenize authored source before a DOM parser can repair malformed nesting or duplicate attrs. */
export function validInlineMarkup(value: string): boolean {
    const stack: string[] = [];
    const tags = /<(?:[^>"']|"[^"]*"|'[^']*')*>/y;
    let offset = 0;
    let opening = value.indexOf('<');
    while (opening !== -1) {
        tags.lastIndex = opening;
        const token = tags.exec(value);
        if (!token) return false;
        offset = tags.lastIndex;
        const match = /^<(\/)?([a-z][a-z\d]*)/i.exec(token[0]);
        if (!match) return false;
        const closing = Boolean(match[1]),
            tag = match[2]!.toLowerCase();
        let attributes = token[0].slice(match[0].length, -1);
        if (!INLINE_ELEMENTS.has(tag)) return false;
        if (closing) {
            if (attributes.trim() || stack.pop() !== tag) return false;
            opening = value.indexOf('<', offset);
            continue;
        }
        const selfClosing = attributes.endsWith('/');
        if (selfClosing) attributes = attributes.slice(0, -1);
        if (
            (selfClosing && !['br', 'wbr'].includes(tag)) ||
            !validAttributes(tag, attributes) ||
            (tag === 'a' && stack.includes('a'))
        )
            return false;
        if (!['br', 'wbr'].includes(tag)) stack.push(tag);
        opening = value.indexOf('<', offset);
    }
    return stack.length === 0;
}
