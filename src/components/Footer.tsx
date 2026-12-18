import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-dark-outline-variant bg-dark-surface-container-lowest py-gutter-xl">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <span className="font-mono text-mono-md text-dark-secondary" dir="ltr">
            ZINEDDINE
          </span>
          <span className="font-body text-body-md text-dark-on-surface-variant">
            · مطعم الوجبات السريعة الراقية
          </span>
        </div>
        <span className="font-mono text-mono-sm text-dark-on-surface-variant" dir="ltr">
          © 2026 ZINEDDINE CRAFT DINING
        </span>
      </div>
    </footer>
  );
};
