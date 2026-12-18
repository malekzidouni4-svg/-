import React, { useMemo, useState } from 'react';
import {
  DishCategory,
  DishItem,
  MENU_CATEGORIES,
  MENU_DISHES,
  TRUFFLE_BOOST_PRICE,
} from '../data/menuData';
import { DishImage } from './DishImage';
import { Tilt3DCard } from './Tilt3DCard';

export interface CartEntry {
  dish: DishItem;
  quantity: number;
}

export interface SubmittedOrder {
  orderNumber: string;
  itemsCount: number;
  totalPrice: number;
  estimatedMinutes: number;
  truffleBoost: boolean;
  summaryText: string;
}

interface MenuSectionProps {
  cart: CartEntry[];
  truffleBoost: boolean;
  onToggleTruffleBoost: () => void;
  onAddToCart: (dish: DishItem) => void;
  onDecrementFromCart: (code: string) => void;
  onClearCart: () => void;
  onSubmitOrder: () => void;
  submittedOrder: SubmittedOrder | null;
  onResetSubmittedOrder: () => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  cart,
  truffleBoost,
  onToggleTruffleBoost,
  onAddToCart,
  onDecrementFromCart,
  onClearCart,
  onSubmitOrder,
  submittedOrder,
  onResetSubmittedOrder,
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | DishCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [recentlyAddedCode, setRecentlyAddedCode] = useState<string | null>(null);

  const filteredDishes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_DISHES.filter((dish) => {
      const matchesCategory = activeCategory === 'all' || dish.category === activeCategory;
      const matchesQuery =
        !query ||
        dish.name.toLowerCase().includes(query) ||
        dish.description.toLowerCase().includes(query) ||
        dish.code.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const totalCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const baseTotal = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.dish.price * entry.quantity, 0),
    [cart]
  );

  const finalTotal = totalCount > 0 && truffleBoost ? baseTotal + TRUFFLE_BOOST_PRICE : baseTotal;

  const estimatedPrep = useMemo(() => {
    if (cart.length === 0) return 0;
    return Math.max(...cart.map((entry) => entry.dish.prepMinutes)) + (truffleBoost ? 1 : 0);
  }, [cart, truffleBoost]);

  const getQuantity = (code: string) => {
    return cart.find((item) => item.dish.code === code)?.quantity ?? 0;
  };

  const handleAddClick = (dish: DishItem) => {
    onAddToCart(dish);
    setRecentlyAddedCode(dish.code);
    setTimeout(() => {
      setRecentlyAddedCode((prev) => (prev === dish.code ? null : prev));
    }, 650);
  };

  return (
    <section
      id="menu"
      className="py-section bg-dark-surface-container-lowest border-b border-dark-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
        {/* Section Header + Command Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-dark-secondary" dir="ltr">
              01 // INTERACTIVE MENU
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
              القائمة التفاعلية المختارة
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose">
              مرّر المؤشر لاستعراض العمق ثلاثي الأبعاد لكل طبق، أو استخدم شريط الأوامر للبحث
              والتخصيص الفوري.
            </p>
          </div>

          {/* Command-Bar Search Input */}
          <div className="w-full lg:w-96">
            <label className="flex flex-col gap-gutter-xs">
              <span className="sr-only">بحث في القائمة</span>
              <div className="relative flex items-center">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined absolute right-3 text-dark-secondary text-title-md pointer-events-none"
                >
                  terminal
                </span>
                <input
                  id="menu-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث بالأمر: واغيو، كمأة، دجاج..."
                  className="w-full pr-10 pl-10 py-3 rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface placeholder-dark-outline font-body text-body-md focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="مسح البحث"
                    className="absolute left-3 text-dark-on-surface-variant hover:text-dark-on-surface"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      close
                    </span>
                  </button>
                )}
              </div>
            </label>
          </div>
        </div>

        {/* Category Filter Tabs + Truffle Add-on Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div
            role="tablist"
            aria-label="تصنيفات القائمة"
            className="inline-flex flex-wrap items-center gap-gutter-sm p-1.5 rounded-full bg-dark-surface-container border border-dark-outline-variant"
          >
            {MENU_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`menu-tab px-gutter-lg py-2 rounded-full font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary ${
                    isSelected
                      ? 'bg-dark-primary text-dark-on-primary'
                      : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                  }`}
                >
                  <span>{category.label}</span>
                </button>
              );
            })}
          </div>

          {/* Live Add-On Toggle */}
          <div className="flex items-center gap-gutter-sm">
            <button
              id="truffle-boost-btn"
              type="button"
              aria-pressed={truffleBoost}
              onClick={onToggleTruffleBoost}
              className={`inline-flex items-center gap-gutter-sm px-gutter-md py-2 rounded-full border font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary ${
                truffleBoost
                  ? 'bg-dark-primary text-dark-on-primary border-dark-primary'
                  : 'bg-dark-surface-container border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface'
              }`}
            >
              <span
                className={`material-symbols-outlined text-title-md ${
                  truffleBoost ? 'text-dark-on-primary' : 'text-dark-secondary'
                }`}
                aria-hidden="true"
              >
                auto_awesome
              </span>
              <span>إضافة كمأة سوداء (+{TRUFFLE_BOOST_PRICE} SAR)</span>
            </button>
          </div>
        </div>

        {/* 3D Bento Dish Grid */}
        {filteredDishes.length > 0 ? (
          <div
            id="dish-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch perspective-stage"
          >
            {filteredDishes.map((dish) => {
              const qtyInCart = getQuantity(dish.code);
              const isJustAdded = recentlyAddedCode === dish.code;

              return (
                <Tilt3DCard
                  key={dish.code}
                  className={`dish-card dish-enter h-full bg-dark-surface-container rounded-md border p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-xl ${
                    dish.isFeaturedSet
                      ? 'border-dark-secondary'
                      : 'border-dark-outline-variant'
                  }`}
                >
                  <article className="flex flex-col justify-between gap-gutter-md h-full">
                    <div className="flex flex-col gap-gutter-md">
                      <div className="relative rounded overflow-hidden bg-dark-surface-container-low border border-dark-outline-variant">
                        <DishImage
                          src={dish.image}
                          alt={dish.name}
                          className="w-full h-52 object-cover"
                        />
                        {qtyInCart > 0 && (
                          <span
                            className="absolute top-3 left-3 px-2.5 py-1 rounded bg-dark-surface-container-lowest/90 border border-dark-outline-variant text-dark-secondary font-mono text-mono-sm tabular-nums"
                            dir="ltr"
                          >
                            IN BAG · {qtyInCart}
                          </span>
                        )}
                      </div>

                      <header className="flex items-start justify-between gap-gutter-sm card-3d-layer-mid">
                        <div>
                          <span className="font-mono text-mono-sm text-dark-secondary" dir="ltr">
                            {dish.code}
                            {dish.isFeaturedSet ? ' · SET' : ''}
                          </span>
                          <h3 className="font-title text-title-lg text-dark-on-surface">
                            {dish.name}
                          </h3>
                        </div>
                        <span
                          className="font-mono text-mono-md text-dark-secondary tabular-nums whitespace-nowrap shrink-0"
                          dir="ltr"
                        >
                          {dish.price} SAR
                        </span>
                      </header>

                      <p className="font-body text-body-md text-dark-on-surface-variant">
                        {dish.description}
                      </p>
                    </div>

                    <footer className="flex items-center justify-between pt-gutter-md border-t border-dark-outline-variant card-3d-layer-top">
                      <span
                        className="font-mono text-mono-sm text-dark-tertiary tabular-nums"
                        dir="ltr"
                      >
                        PREP {String(dish.prepMinutes).padStart(2, '0')} MIN
                      </span>

                      <button
                        type="button"
                        onClick={() => handleAddClick(dish)}
                        className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary whitespace-nowrap shrink-0"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          {isJustAdded ? 'check' : 'add'}
                        </span>
                        <span>{isJustAdded ? 'تمت الإضافة' : 'أضف للطلب'}</span>
                      </button>
                    </footer>
                  </article>
                </Tilt3DCard>
              );
            })}
          </div>
        ) : (
          <div className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-gutter-xl flex flex-col items-center justify-center gap-gutter-md text-center">
            <span
              className="material-symbols-outlined text-4xl text-dark-secondary"
              aria-hidden="true"
            >
              search_off
            </span>
            <p className="font-title text-title-md text-dark-on-surface">
              لم يتم العثور على أطباق مطابقة لـ «{searchQuery}»
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="px-gutter-lg py-2 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface font-label text-label-lg hover:bg-dark-surface-bright transition-colors"
            >
              عرض جميع الأطباق
            </button>
          </div>
        )}

        {/* Interactive Live Order Summary Bar */}
        <div
          id="order-tray"
          className="rounded-md bg-dark-surface-container-high border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
        >
          {submittedOrder ? (
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
              <div className="flex items-start sm:items-center gap-gutter-md">
                <div className="w-10 h-10 rounded bg-dark-surface-container flex items-center justify-center border border-dark-tertiary text-dark-tertiary shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    check_circle
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <span className="font-title text-title-md text-dark-on-surface">
                      تم إرسال طلبك للمطبخ المفتوح
                    </span>
                    <span
                      className="font-mono text-mono-sm text-dark-tertiary tabular-nums"
                      dir="ltr"
                    >
                      {submittedOrder.orderNumber} · EST {submittedOrder.estimatedMinutes} MIN
                    </span>
                  </div>
                  <span className="font-body text-body-md text-dark-on-surface-variant">
                    {submittedOrder.summaryText}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-gutter-md self-end sm:self-center shrink-0">
                <span
                  className="font-mono text-headline-md text-dark-secondary tabular-nums"
                  dir="ltr"
                >
                  {submittedOrder.totalPrice} SAR
                </span>
                <button
                  type="button"
                  onClick={onResetSubmittedOrder}
                  className="px-gutter-md py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:-translate-y-0.5 transition-transform whitespace-nowrap shrink-0"
                >
                  طلب جديد
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <div className="w-10 h-10 rounded bg-dark-surface-container flex items-center justify-center border border-dark-outline-variant shrink-0">
                    <span
                      className="material-symbols-outlined text-dark-secondary text-title-md"
                      aria-hidden="true"
                    >
                      shopping_bag
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span id="tray-summary" className="font-title text-title-md text-dark-on-surface">
                      سلة الطلب الفوري: {totalCount} أطباق
                    </span>
                    <span
                      id="tray-items-list"
                      className="font-body text-body-md text-dark-on-surface-variant"
                    >
                      {totalCount > 0
                        ? `التحضير المقدر: ${estimatedPrep} دقائق${
                            truffleBoost ? ' · مع إضافة الكمأة السوداء' : ''
                          }`
                        : 'اختر أي طبق من القائمة لإضافته وتجهيزه خلال دقائق'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-gutter-md self-end sm:self-center shrink-0">
                  <span
                    id="tray-total"
                    className="font-mono text-headline-md text-dark-secondary tabular-nums"
                    dir="ltr"
                  >
                    {finalTotal} SAR
                  </span>

                  {totalCount > 0 && (
                    <>
                      <button
                        type="button"
                        onClick={onClearCart}
                        className="px-gutter-md py-2.5 rounded bg-dark-surface-container text-dark-on-surface-variant border border-dark-outline-variant font-label text-label-lg hover:text-dark-on-surface transition-colors whitespace-nowrap shrink-0"
                      >
                        إفراغ
                      </button>
                      <button
                        type="button"
                        onClick={onSubmitOrder}
                        className="inline-flex items-center gap-gutter-xs px-gutter-lg py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg shadow-md transition-transform duration-state-change hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                      >
                        <span>تأكيد الطلب</span>
                      </button>
                    </>
                  )}
                  {totalCount === 0 && (
                    <button
                      type="button"
                      onClick={onClearCart}
                      disabled
                      className="px-gutter-md py-2.5 rounded bg-dark-surface-container text-dark-on-surface-variant/50 border border-dark-outline-variant font-label text-label-lg cursor-not-allowed whitespace-nowrap shrink-0"
                    >
                      إفراغ
                    </button>
                  )}
                </div>
              </div>

              {/* Itemized Quantity Steppers */}
              {cart.length > 0 && (
                <div className="pt-gutter-md border-t border-dark-outline-variant flex flex-wrap gap-gutter-sm">
                  {cart.map(({ dish, quantity }) => (
                    <div
                      key={dish.code}
                      className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded bg-dark-surface-container border border-dark-outline-variant"
                    >
                      <span className="font-body text-body-md text-dark-on-surface">
                        {dish.name}
                      </span>
                      <div className="flex items-center gap-1 border-r border-dark-outline-variant pr-2">
                        <button
                          type="button"
                          onClick={() => onDecrementFromCart(dish.code)}
                          aria-label={`إنقاص كمية ${dish.name}`}
                          className="w-6 h-6 rounded bg-dark-surface-container-high text-dark-on-surface hover:text-dark-primary flex items-center justify-center"
                        >
                          <span className="material-symbols-outlined text-sm" aria-hidden="true">
                            remove
                          </span>
                        </button>
                        <span
                          className="font-mono text-mono-sm text-dark-secondary tabular-nums min-w-5 text-center"
                          dir="ltr"
                        >
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onAddToCart(dish)}
                          aria-label={`زيادة كمية ${dish.name}`}
                          className="w-6 h-6 rounded bg-dark-surface-container-high text-dark-on-surface hover:text-dark-primary flex items-center justify-center"
                        >
                          <span className="material-symbols-outlined text-sm" aria-hidden="true">
                            add
                          </span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
};
