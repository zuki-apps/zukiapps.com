'use client';

import { useSelectedLayoutSegment } from 'next/navigation';

/**
 * Renders children only on the product's root page (no child segment under the
 * product layout), so product-level JSON-LD is not repeated on /support, /privacy, etc.
 * Still server-rendered into the static HTML.
 */
export default function ProductRootOnly({ children }: { children: React.ReactNode }) {
  return useSelectedLayoutSegment() === null ? <>{children}</> : null;
}
