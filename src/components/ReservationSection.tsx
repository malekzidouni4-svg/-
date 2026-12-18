import React, { useState } from 'react';
import {
  GUEST_COUNT_OPTIONS,
  INTERIOR_DINING_IMAGE,
  TIME_SLOT_OPTIONS,
} from '../data/menuData';
import { DishImage } from './DishImage';

export interface ReservationRecord {
  reference: string;
  guestName: string;
  guestPhone: string;
  guestsLabel: string;
  timeLabel: string;
  timeValue: string;
}

interface ReservationSectionProps {
  savedReservation: ReservationRecord | null;
  onConfirmReservation: (record: ReservationRecord) => void;
  onEditReservation: () => void;
}

export const ReservationSection: React.FC<ReservationSectionProps> = ({
  savedReservation,
  onConfirmReservation,
  onEditReservation,
}) => {
  const [selectedGuestValue, setSelectedGuestValue] = useState('2');
  const [selectedTimeValue, setSelectedTimeValue] = useState('21:30');
  const [guestName, setGuestName] = useState(savedReservation?.guestName ?? '');
  const [guestPhone, setGuestPhone] = useState(savedReservation?.guestPhone ?? '');
  const [phoneError, setPhoneError] = useState('');

  const selectedGuestOption =
    GUEST_COUNT_OPTIONS.find((opt) => opt.value === selectedGuestValue) ?? GUEST_COUNT_OPTIONS[0];
  const selectedTimeOption =
    TIME_SLOT_OPTIONS.find((opt) => opt.value === selectedTimeValue) ?? TIME_SLOT_OPTIONS[1];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = guestPhone.replace(/\s+/g, '');
    if (cleanedPhone.length > 0 && !/^\+?\d{8,14}$/.test(cleanedPhone)) {
      setPhoneError('يرجى إدخال رقم جوال صحيح (مثال: 0501234567)');
      return;
    }
    setPhoneError('');

    const finalName = guestName.trim() || 'ضيفنا الكريم';
    const randomRef = `ZN-RES-${Math.floor(100 + Math.random() * 900)}`;

    onConfirmReservation({
      reference: randomRef,
      guestName: finalName,
      guestPhone: guestPhone.trim(),
      guestsLabel: selectedGuestOption.label,
      timeLabel: selectedTimeOption.label,
      timeValue: selectedTimeOption.value,
    });
  };

  return (
    <section id="reserve" className="py-section bg-dark-surface">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Atmospheric Dining Space Showcase */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <span className="font-mono text-mono-sm text-dark-secondary" dir="ltr">
              02 // TABLE RESERVATION
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
              احجز مقعدك أمام المطبخ المفتوح
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
              استمتع بأجواء زين الدين المسائية مع إضاءة معمارية دافئة وخدمة طاولات سريعة دون
              انتظار.
            </p>

            <div className="rounded-lg overflow-hidden border border-dark-outline-variant bg-dark-surface-container shadow-2xl">
              <DishImage
                src={INTERIOR_DINING_IMAGE}
                alt="التصميم الداخلي المعاصر لمطعم زين الدين في المساء"
                className="w-full h-72 object-cover"
              />
            </div>

            <div className="grid grid-cols-2 gap-gutter-md pt-gutter-sm">
              <div className="p-gutter-md rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-dark-on-surface">الموقع</span>
                <span className="font-body text-body-md text-dark-on-surface-variant">
                  الرياض · طريق التحلية
                </span>
              </div>
              <div className="p-gutter-md rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-dark-on-surface">ساعات العمل</span>
                <span className="font-mono text-mono-md text-dark-secondary tabular-nums" dir="ltr">
                  12:00 – 02:00
                </span>
              </div>
            </div>
          </div>

          {/* Interactive 2-Step Reservation Card */}
          <div className="lg:col-span-6">
            <div className="rounded-xl bg-dark-surface-container border border-dark-outline-variant p-gutter-xl shadow-2xl flex flex-col gap-gutter-lg">
              <div className="flex items-center justify-between border-b border-dark-outline-variant pb-gutter-md">
                <h3 className="font-title text-title-lg text-dark-on-surface">
                  تأكيد حجز الطاولة
                </h3>
                <span className="font-mono text-mono-sm text-dark-tertiary" dir="ltr">
                  INSTANT SLOT
                </span>
              </div>

              {!savedReservation ? (
                <form id="booking-form" onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
                  {/* Guest Count */}
                  <div className="flex flex-col gap-gutter-sm">
                    <span className="font-label text-label-lg text-dark-on-surface">عدد الضيوف</span>
                    <div className="grid grid-cols-4 gap-gutter-sm">
                      {GUEST_COUNT_OPTIONS.map((option) => {
                        const isActive = selectedGuestValue === option.value;
                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => setSelectedGuestValue(option.value)}
                            className={`guest-btn py-2.5 rounded font-label text-label-lg transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary ${
                              isActive
                                ? 'bg-dark-primary text-dark-on-primary'
                                : 'bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface hover:bg-dark-surface-bright'
                            }`}
                          >
                            {option.value}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time Slot */}
                  <div className="flex flex-col gap-gutter-sm">
                    <span className="font-label text-label-lg text-dark-on-surface">
                      الوقت المفضل
                    </span>
                    <div className="grid grid-cols-3 gap-gutter-sm">
                      {TIME_SLOT_OPTIONS.map((slot) => {
                        const isActive = selectedTimeValue === slot.value;
                        return (
                          <button
                            key={slot.value}
                            type="button"
                            onClick={() => setSelectedTimeValue(slot.value)}
                            className={`time-btn py-2.5 rounded font-mono text-mono-md transition-colors duration-state-change tabular-nums focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary ${
                              isActive
                                ? 'bg-dark-primary text-dark-on-primary'
                                : 'bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface hover:bg-dark-surface-bright'
                            }`}
                            dir="ltr"
                          >
                            {slot.value}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Guest Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-lg text-dark-on-surface">الاسم</span>
                      <input
                        id="guest-name"
                        type="text"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="مثال: طارق المنصور"
                        className="w-full px-gutter-md py-3 rounded bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface placeholder-dark-outline font-body text-body-md focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                      />
                    </label>

                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-lg text-dark-on-surface">
                        رقم الجوال
                      </span>
                      <input
                        id="guest-phone"
                        type="tel"
                        inputMode="numeric"
                        dir="ltr"
                        value={guestPhone}
                        onChange={(e) => {
                          setGuestPhone(e.target.value);
                          if (phoneError) setPhoneError('');
                        }}
                        placeholder="050 123 4567"
                        className="w-full px-gutter-md py-3 rounded bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface placeholder-dark-outline font-mono text-mono-md text-right focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                      />
                    </label>
                  </div>

                  {phoneError && (
                    <p className="font-body text-body-md text-dark-error" role="alert">
                      {phoneError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg shadow-lg transition-transform duration-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      event_available
                    </span>
                    <span>تأكيد الحجز الفوري</span>
                  </button>
                </form>
              ) : (
                /* Booking Confirmation State */
                <div
                  id="booking-confirmation"
                  className="p-gutter-lg rounded-md bg-dark-surface-container-low border border-dark-tertiary flex flex-col gap-gutter-md"
                >
                  <div className="flex items-center gap-gutter-sm text-dark-tertiary">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                      check_circle
                    </span>
                    <span className="font-title text-title-lg text-dark-on-surface">
                      تم تأكيد طاولتك بنجاح
                    </span>
                  </div>

                  <p id="booking-summary-text" className="font-body text-body-md text-dark-on-surface-variant">
                    أهلاً {savedReservation.guestName}، تم حجز طاولة لـ{' '}
                    {savedReservation.guestsLabel} الساعة {savedReservation.timeLabel} في صالة المطبخ
                    المفتوح.
                  </p>

                  <div className="flex items-center justify-between pt-gutter-sm border-t border-dark-outline-variant">
                    <span className="font-mono text-mono-md text-dark-secondary" dir="ltr">
                      REF: {savedReservation.reference}
                    </span>
                    <button
                      type="button"
                      onClick={onEditReservation}
                      className="font-label text-label-lg text-dark-primary hover:underline"
                    >
                      تعديل الحجز
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
