'use client';

import { GlobalBackground } from '@/components/ui/animated-background';

export function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <>
      <GlobalBackground />
      {children}
    </>
  );
}
