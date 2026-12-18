/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CartEntry, MenuSection, SubmittedOrder } from './components/MenuSection';
import { ReservationRecord, ReservationSection } from './components/ReservationSection';
import {
  DishItem,
  MENU_DISHES,
  SIGNATURE_HERO_DISH,
  TRUFFLE_BOOST_PRICE,
} from './data/menuData';

const STORAGE_KEYS = {
  cart: 'zineddine_cart_v1',
  truffleBoost: 'zineddine_truffle_boost_v1',
  reservation: 'zineddine_reservation_v1',
};

const ALL_DISHES = [SIGNATURE_HERO_DISH, ...MENU_DISHES];

function loadInitialCart(): CartEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.cart);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((entry: CartEntry) => {
        const freshDish = ALL_DISHES.find((d) => d.code === entry?.dish?.code);
        return freshDish && typeof entry.quantity === 'number' && entry.quantity > 0
          ? { dish: freshDish, quantity: entry.quantity }
          : null;
      })
      .filter((entry): entry is CartEntry => entry !== null);
  } catch {
    return [];
  }
}

function loadInitialTruffleBoost(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEYS.truffleBoost) === 'true';
  } catch {
    return false;
  }
}

function loadInitialReservation(): ReservationRecord | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.reservation);
    return raw ? (JSON.parse(raw) as ReservationRecord) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartEntry[]>(loadInitialCart);
  const [truffleBoost, setTruffleBoost] = useState<boolean>(loadInitialTruffleBoost);
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrder | null>(null);
  const [savedReservation, setSavedReservation] = useState<ReservationRecord | null>(
    loadInitialReservation
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.truffleBoost, String(truffleBoost));
    } catch {
      // Ignore storage quota errors
    }
  }, [truffleBoost]);

  useEffect(() => {
    try {
      if (savedReservation) {
        localStorage.setItem(STORAGE_KEYS.reservation, JSON.stringify(savedReservation));
      } else {
        localStorage.removeItem(STORAGE_KEYS.reservation);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [savedReservation]);

  const totalCartCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const heroQuantityInCart = useMemo(
    () => cart.find((entry) => entry.dish.code === SIGNATURE_HERO_DISH.code)?.quantity ?? 0,
    [cart]
  );

  const handleAddToCart = (dish: DishItem) => {
    setSubmittedOrder(null);
    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.dish.code === dish.code);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return updated;
      }
      return [...prev, { dish, quantity: 1 }];
    });
  };

  const handleDecrementFromCart = (code: string) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.dish.code === code ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleSubmitOrder = () => {
    if (cart.length === 0) return;
    const baseTotal = cart.reduce((sum, item) => sum + item.dish.price * item.quantity, 0);
    const totalPrice = truffleBoost ? baseTotal + TRUFFLE_BOOST_PRICE : baseTotal;
    const estimatedMinutes =
      Math.max(...cart.map((item) => item.dish.prepMinutes)) + (truffleBoost ? 1 : 0);
    const summaryParts = cart.map((item) =>
      item.quantity > 1 ? `${item.dish.name} ×${item.quantity}` : item.dish.name
    );
    if (truffleBoost) {
      summaryParts.push('كمأة سوداء');
    }

    setSubmittedOrder({
      orderNumber: `ZN-${Math.floor(100 + Math.random() * 900)}`,
      itemsCount: totalCartCount,
      totalPrice,
      estimatedMinutes,
      truffleBoost,
      summaryText: summaryParts.join(' · '),
    });
    setCart([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      <Header cartCount={totalCartCount} />

      <main id="top" className="flex-1">
        <HeroSection
          onAddToCart={handleAddToCart}
          heroQuantityInCart={heroQuantityInCart}
        />

        <MenuSection
          cart={cart}
          truffleBoost={truffleBoost}
          onToggleTruffleBoost={() => setTruffleBoost((prev) => !prev)}
          onAddToCart={handleAddToCart}
          onDecrementFromCart={handleDecrementFromCart}
          onClearCart={handleClearCart}
          onSubmitOrder={handleSubmitOrder}
          submittedOrder={submittedOrder}
          onResetSubmittedOrder={() => setSubmittedOrder(null)}
        />

        <ReservationSection
          savedReservation={savedReservation}
          onConfirmReservation={(record) => setSavedReservation(record)}
          onEditReservation={() => setSavedReservation(null)}
        />
      </main>

      <Footer />
    </div>
  );
}
