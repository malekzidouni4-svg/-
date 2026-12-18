import React, { useEffect, useState } from 'react';
import { DishItem, HERO_COMMANDS, SIGNATURE_HERO_DISH } from '../data/menuData';
import { DishImage } from './DishImage';
import { Tilt3DCard } from './Tilt3DCard';

interface HeroSectionProps {
  onAddToCart: (dish: DishItem) => void;
  heroQuantityInCart: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onAddToCart,
  heroQuantityInCart,
}) => {
  const [commandIndex, setCommandIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCommandIndex((prev) => (prev + 1) % HERO_COMMANDS.length);
    }, 3400);
    return () => clearInterval(interval);
  }, []);

  const handleAddHeroDish = () => {
    onAddToCart(SIGNATURE_HERO_DISH);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 900);
  };

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-b border-dark-outline-variant bg-dark-surface"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-12 lg:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Right Column: Editorial Copy & Command Prompt */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            {/* Live Terminal Prompt */}
            <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-2 rounded bg-dark-surface-container-low border border-dark-outline-variant self-start max-w-full overflow-hidden">
              <span className="font-mono text-mono-sm text-dark-primary" dir="ltr">
                &gt;
              </span>
              <code
                id="hero-command-text"
                className="font-mono text-mono-sm text-dark-secondary truncate"
                dir="ltr"
              >
                {HERO_COMMANDS[commandIndex]}
              </code>
              <span className="w-2 h-4 bg-dark-primary cursor-blink shrink-0" aria-hidden="true" />
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
              وجبات سريعة بمستوى المطاعم الفاخرة
            </h1>

            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              نعيد صياغة مفهوم البرغر والمقرمشات الحرفية باستخدام لحم الواغيو الياباني، خبز البريوش
              المخمر، وصلصات الكمأة المحضرة لحظياً في مطبخنا المفتوح.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg shadow-xl transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  restaurant_menu
                </span>
                <span>استكشف القائمة التفاعلية</span>
              </a>

              <a
                href="#reserve"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-dark-surface-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-secondary whitespace-nowrap shrink-0"
              >
                <span>حجز طاولة فورية</span>
              </a>
            </div>

            {/* Key Telemetry Metrics */}
            <div className="grid grid-cols-3 gap-gutter-md pt-gutter-lg border-t border-dark-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <span
                  className="font-mono text-headline-md text-dark-secondary tabular-nums"
                  dir="ltr"
                >
                  08 MIN
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant">
                  متوسط التحضير
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span
                  className="font-mono text-headline-md text-dark-on-surface tabular-nums"
                  dir="ltr"
                >
                  A5 WAGYU
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant">
                  لحم معتق طازج
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span
                  className="font-mono text-headline-md text-dark-tertiary tabular-nums"
                  dir="ltr"
                >
                  4.9 / 5
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant">
                  تقييم الضيوف
                </span>
              </div>
            </div>
          </div>

          {/* Left Column: Interactive 3D Floating Hero Showcase */}
          <div className="lg:col-span-6 perspective-stage">
            <Tilt3DCard
              id="hero-3d-card"
              className="hero-float relative rounded-xl bg-dark-surface-container border border-dark-outline-variant p-gutter-lg shadow-2xl"
            >
              <div className="relative rounded-lg overflow-hidden bg-dark-surface-container-lowest border border-dark-outline-variant">
                <DishImage
                  src={SIGNATURE_HERO_DISH.image}
                  alt={SIGNATURE_HERO_DISH.description}
                  className="w-full h-80 lg:h-96 object-cover"
                />
              </div>

              {/* 3D Elevated Floating Telemetry Card */}
              <div className="card-3d-layer-mid mt-gutter-md flex items-center justify-between gap-gutter-md p-gutter-md rounded-md bg-dark-surface-container-high border border-dark-outline-variant">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-dark-secondary" dir="ltr">
                    SIGNATURE · {SIGNATURE_HERO_DISH.code}
                  </span>
                  <span className="font-title text-title-lg text-dark-on-surface">
                    {SIGNATURE_HERO_DISH.name}
                  </span>
                </div>
                <div className="flex items-center gap-gutter-md shrink-0">
                  <span
                    className="font-mono text-title-lg text-dark-secondary tabular-nums"
                    dir="ltr"
                  >
                    {SIGNATURE_HERO_DISH.price} SAR
                  </span>
                  <button
                    type="button"
                    onClick={handleAddHeroDish}
                    className="inline-flex items-center justify-center w-10 h-10 rounded bg-dark-primary text-dark-on-primary shadow-md transition-transform duration-state-change hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary relative"
                    aria-label={`أضف ${SIGNATURE_HERO_DISH.name} للطلب`}
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {justAdded ? 'check' : 'add'}
                    </span>
                    {heroQuantityInCart > 0 && (
                      <span
                        className="absolute -top-2 -left-2 min-w-5 h-5 px-1 rounded-full bg-dark-tertiary text-dark-on-tertiary font-mono text-mono-sm font-bold flex items-center justify-center tabular-nums shadow"
                        dir="ltr"
                      >
                        {heroQuantityInCart}
                      </span>
                    )}
                  </button>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  );
};
