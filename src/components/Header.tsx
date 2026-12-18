import React, { useState } from 'react';

interface HeaderProps {
  cartCount: number;
}

export const Header: React.FC<HeaderProps> = ({ cartCount }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-dark-outline-variant bg-dark-surface-container-lowest/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin h-20 flex items-center justify-between gap-gutter-md">
        {/* Brand Mark */}
        <a
          href="#top"
          className="flex items-center gap-gutter-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary rounded shrink-0"
        >
          <div className="w-10 h-10 rounded bg-dark-primary text-dark-on-primary flex items-center justify-center shadow-lg">
            <span className="font-mono text-mono-md font-bold" dir="ltr">
              ZN
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-dark-on-surface leading-tight whitespace-nowrap">
              زين الدين
            </span>
            <span
              className="font-mono text-mono-sm text-dark-secondary tracking-wider whitespace-nowrap"
              dir="ltr"
            >
              ZINEDDINE
            </span>
          </div>
        </a>

        {/* Navigation Links */}
        <nav aria-label="التنقل الرئيسي" className="hidden md:flex items-center gap-gutter-xl">
          <a
            href="#experience"
            className="font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            التجربة
          </a>
          <a
            href="#menu"
            className="font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-state-change whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
          >
            <span>القائمة التفاعلية</span>
            {cartCount > 0 && (
              <span
                className="font-mono text-mono-sm text-dark-primary tabular-nums"
                dir="ltr"
              >
                ({cartCount})
              </span>
            )}
          </a>
          <a
            href="#reserve"
            className="font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            حجز طاولة
          </a>
        </nav>

        {/* Live Kitchen Telemetry + Primary CTA */}
        <div className="flex items-center gap-gutter-md shrink-0">
          <div className="hidden lg:flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-dark-surface-container border border-dark-outline-variant">
            <span className="w-2 h-2 rounded-full bg-dark-tertiary" aria-hidden="true" />
            <span
              className="font-mono text-mono-sm text-dark-tertiary tabular-nums whitespace-nowrap"
              dir="ltr"
            >
              KITCHEN LIVE · 08 MIN
            </span>
          </div>

          <a
            href="#reserve"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg shadow-lg transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary whitespace-nowrap shrink-0"
          >
            <span>احجز طاولتك</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="التنقل على الجوال"
          className="md:hidden border-t border-dark-outline-variant bg-dark-surface-container-low px-gutter-lg py-gutter-md flex flex-col gap-gutter-sm"
        >
          <a
            href="#experience"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface"
          >
            التجربة
          </a>
          <a
            href="#menu"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface flex items-center justify-between"
          >
            <span>القائمة التفاعلية</span>
            {cartCount > 0 && (
              <span className="font-mono text-mono-sm text-dark-primary tabular-nums" dir="ltr">
                {cartCount} أطباق
              </span>
            )}
          </a>
          <a
            href="#reserve"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface"
          >
            حجز طاولة
          </a>
        </nav>
      )}
    </header>
  );
};
