'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

export function WebsiteShell({ children, header, footer, floatingContact }: { children: ReactNode; header: ReactNode; footer: ReactNode; floatingContact: ReactNode }) {
  const pathname = usePathname();
  const standalone = pathname === '/card' || pathname === '/card/' || /^\/(admin|portal)(?:\/|$)/.test(pathname);
  return <>{!standalone && header}<main id="main">{children}</main>{!standalone && footer}{!standalone && floatingContact}</>;
}
