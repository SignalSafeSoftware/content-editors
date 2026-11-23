/** Own the paired subscriptions for an inert, lazily rendered slide thumbnail. */
export function observeSlideThumbnail(
    element: HTMLElement | null,
    onWidth: (width: number) => void,
    onVisible: () => void
): (() => void) | undefined {
    if (!element) return;
    element.setAttribute('inert', '');
    const resize =
        typeof ResizeObserver === 'undefined'
            ? undefined
            : new ResizeObserver(() => onWidth(element.clientWidth || 160));
    resize?.observe(element);
    const intersection = observeVisibility(element, onVisible);
    return () => {
        resize?.disconnect();
        intersection?.disconnect();
    };
}

function observeVisibility(
    element: HTMLElement,
    onVisible: () => void
): IntersectionObserver | undefined {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
            onVisible();
            observer.disconnect();
        }
    });
    observer.observe(element);
    return observer;
}
