/**
 * Vitest setup for frontend/shared tests (vitest.shared.config.ts).
 */
import { vi } from 'vitest';
import failOnConsole from 'vitest-fail-on-console';

failOnConsole({ shouldFailOnWarn: true });
import '@testing-library/jest-dom/vitest';
import { installOffsetParentFixture } from './offsetParentFixture';

installOffsetParentFixture();

vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
Object.defineProperty(globalThis, 'IS_REACT_ACT_ENVIRONMENT', { value: true, writable: true, configurable: true });

Object.defineProperty(globalThis, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
    }),
});

vi.stubGlobal('ResizeObserver', class { observe = vi.fn(); unobserve = vi.fn(); disconnect = vi.fn(); });
