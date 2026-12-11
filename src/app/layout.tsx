import type { ReactNode } from "react";

/**
 * Root layout. The real page frame (<html lang dir>, fonts, metadata, cookie banner) lives in
 * src/app/[locale]/layout.tsx, because the language decides `lang`, `dir` and every text.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
