import { createElement, type ReactNode } from 'react';
import type { SlideHeadingProps } from './contracts/types.gen';
const HEADING_TAGS = { 1: 'h1', 2: 'h2', 3: 'h3', 4: 'h4', 5: 'h5', 6: 'h6' } as const;
export function headingMarkdown(level: SlideHeadingProps['level'], className?: string) {
    const heading = ({ children }: { children?: ReactNode }) =>
        createElement(HEADING_TAGS[level ?? 2], { className }, children);
    return level
        ? {
              p: heading,
              h1: heading,
              h2: heading,
              h3: heading,
              h4: heading,
              h5: heading,
              h6: heading,
          }
        : { p: heading };
}
