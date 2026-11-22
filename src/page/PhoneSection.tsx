import type { ReactNode } from 'react';

export function PhoneSection({ children }: { children: ReactNode }) {
  return (
    <section id="phone" className="phone-section" aria-label="Interactive phone" tabIndex={-1}>
      {children}
    </section>
  );
}
