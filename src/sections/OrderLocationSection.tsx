'use client';

import { useState } from 'react';
import type { BrandBundle, BuildMode, OrderLocationSectionConfig } from '@contracts';
import { formatOpeningHours } from '@content';
import { Dialog } from '@design-system';
import { resolveMapsLink, resolveOrderingAction } from '@integrations';

const PIZZA_SIZES = ['Small', 'Medium', 'Large', 'Extra Large'] as const;
const ORDER_MODES = ['Delivery', 'Pickup', 'Dine-In'] as const;

/**
 * ACT VI — Real Stone Pizza Phalia Contact Ledger, Interactive Order Builder & FAQ Accordion.
 * Dark Volcanic Hearth editorial layout with blazing ember accent (#FF6A2B) and real public
 * Stone Pizza Phalia contact info (Yadgar Plaza, 0344-7564771 / 0340-1481424 / 0313-7564771,
 * Daily 10:00 AM – 2:00 AM, TikTok @the.stone.pizza).
 */
export function OrderLocationSection({
  config,
  bundle,
  buildMode,
}: {
  readonly config: OrderLocationSectionConfig;
  readonly bundle: BrandBundle;
  readonly buildMode: BuildMode;
}) {
  const [orderMode, setOrderMode] = useState<(typeof ORDER_MODES)[number]>('Delivery');
  const [selectedDish, setSelectedDish] = useState(bundle.content.items[0]?.name ?? 'Malai Boti');
  const [selectedSize, setSelectedSize] = useState<string>(PIZZA_SIZES[2]);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [dialogMessage, setDialogMessage] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const primaryChannel =
    bundle.brand.orderingChannels.find((c) => c.primary) ?? bundle.brand.orderingChannels[0];
  const mapsUrl = resolveMapsLink(bundle.brand.location, buildMode);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!primaryChannel) return;
    const summary = `${selectedDish} (${selectedSize}, ${orderMode})${customerName ? ` · Name: ${customerName}` : ''}${phone ? ` · Phone: ${phone}` : ''}${orderMode === 'Delivery' && address ? ` · Address: ${address}` : ''}${notes ? ` · Notes: ${notes}` : ''}`;
    const resolved = resolveOrderingAction(primaryChannel, buildMode, summary);
    if (resolved.disabled || !resolved.href) {
      setDialogMessage(
        `Order Summary Prepared: ${summary}. In demo preview mode nothing is dispatched automatically. At launch, this opens WhatsApp directly to ${bundle.brand.displayName} (${primaryChannel.label}).`,
      );
      return;
    }
    window.open(resolved.href, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <section
        id={config.id}
        data-surface="dark"
        aria-labelledby={`${config.id}-title`}
        className="relative overflow-hidden py-24 text-[#F3E8D4] lg:py-32"
        style={{
          background:
            'radial-gradient(80% 60% at 14% 0%, rgba(255, 106, 43, 0.22), transparent 62%), #14110F',
        }}
      >
        <div className="mx-auto grid w-full max-w-[1220px] items-start gap-12 px-[6vw] lg:grid-cols-12">
          {/* LEFT — MONUMENTAL HEADLINE & REAL PUBLIC STORE LEDGER */}
          <div className="lg:col-span-6">
            {config.eyebrow ? (
              <p
                className="mb-3 text-[12px] uppercase tracking-[0.14em] text-[#BDAE97]"
                style={{ fontFamily: 'var(--font-space-mono)' }}
              >
                {config.eyebrow}
              </p>
            ) : null}

            <h2
              id={`${config.id}-title`}
              className="m-0 uppercase leading-[0.9] tracking-[0.005em]"
              style={{
                fontFamily: 'var(--font-display-family)',
                fontSize: 'clamp(64px, 10.5vw, 156px)',
                color: '#F3E8D4',
              }}
            >
              {config.headline}
            </h2>

            <p className="mt-5 max-w-md text-base leading-relaxed text-[#BDAE97]">
              {config.subtitle}
            </p>

            {/* Clean Architectural Info Ledger */}
            <ul className="mt-8 max-w-[480px] list-none p-0">
              <li className="flex flex-wrap justify-between gap-4 border-t border-[#F3E8D4]/15 py-4 text-[16px]">
                <span
                  className="pt-0.5 text-[12px] uppercase tracking-[0.12em] text-[#BDAE97]"
                  style={{ fontFamily: 'var(--font-space-mono)' }}
                >
                  Call / WhatsApp
                </span>
                <span className="text-right font-semibold text-[#FFB347]">
                  0344-7564771 · 0340-1481424 · 0313-7564771
                </span>
              </li>

              <li className="flex flex-wrap justify-between gap-4 border-t border-[#F3E8D4]/15 py-4 text-[16px]">
                <span
                  className="pt-0.5 text-[12px] uppercase tracking-[0.12em] text-[#BDAE97]"
                  style={{ fontFamily: 'var(--font-space-mono)' }}
                >
                  Shop
                </span>
                <span className="text-right font-semibold text-[#F3E8D4]">
                  {bundle.brand.location.streetAddress}
                </span>
              </li>

              {config.showHours &&
              bundle.brand.location.hours &&
              bundle.brand.location.hours.length > 0 ? (
                <li className="flex flex-wrap justify-between gap-4 border-t border-[#F3E8D4]/15 py-4 text-[16px]">
                  <span
                    className="pt-0.5 text-[12px] uppercase tracking-[0.12em] text-[#BDAE97]"
                    style={{ fontFamily: 'var(--font-space-mono)' }}
                  >
                    Hours
                  </span>
                  <span className="text-right font-semibold text-[#F3E8D4]">
                    {bundle.brand.location.hours.map((h) => formatOpeningHours(h)).join(' · ')}
                  </span>
                </li>
              ) : null}

              {config.showSocials && bundle.brand.socials.length > 0 ? (
                <li className="flex flex-wrap justify-between gap-4 border-t border-[#F3E8D4]/15 py-4 text-[16px]">
                  <span
                    className="pt-0.5 text-[12px] uppercase tracking-[0.12em] text-[#BDAE97]"
                    style={{ fontFamily: 'var(--font-space-mono)' }}
                  >
                    TikTok
                  </span>
                  <a
                    href={bundle.brand.socials[0]!.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#FFB347] underline underline-offset-4 hover:text-[#F3E8D4]"
                  >
                    {bundle.brand.socials[0]!.handle}
                  </a>
                </li>
              ) : null}
            </ul>

            {mapsUrl ? (
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#FFB347] underline underline-offset-4"
              >
                Open Yadgar Plaza on Google Maps →
              </a>
            ) : null}
          </div>

          {/* RIGHT — DARK VOLCANIC INTERACTIVE ORDER BUILDER CARD */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="rounded-[26px] border border-[#F3E8D4]/15 bg-[#1D1815] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3
                  className="m-0 uppercase leading-none"
                  style={{
                    fontFamily: 'var(--font-display-family)',
                    fontSize: '36px',
                    color: '#F3E8D4',
                  }}
                >
                  Place your order
                </h3>
                <span
                  className="text-[11px] uppercase tracking-[0.12em] text-[#FFB347]"
                  style={{ fontFamily: 'var(--font-space-mono)' }}
                >
                  {buildMode === 'demo' ? 'Preview Mode' : 'Live WhatsApp'}
                </span>
              </div>

              {/* Segmented Delivery / Pickup / Dine-In Mode Switcher */}
              <div className="mt-5 flex gap-2" role="group" aria-label="Order service mode">
                {ORDER_MODES.map((m) => {
                  const active = m === orderMode;
                  return (
                    <button
                      key={m}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setOrderMode(m)}
                      className="min-h-[46px] flex-1 rounded-full text-sm font-bold transition-all duration-150"
                      style={{
                        backgroundColor: active ? '#FF6A2B' : 'transparent',
                        color: active ? '#14110F' : '#F3E8D4',
                        border: active
                          ? '1px solid #FF6A2B'
                          : '1px solid rgba(243, 232, 212, 0.25)',
                      }}
                    >
                      {m}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span
                    className="mb-1.5 block text-[11px] uppercase tracking-[0.12em] text-[#BDAE97]"
                    style={{ fontFamily: 'var(--font-space-mono)' }}
                  >
                    Pizza / Item
                  </span>
                  <select
                    value={selectedDish}
                    onChange={(e) => setSelectedDish(e.target.value)}
                    className="min-h-[48px] w-full rounded-[14px] border border-[#F3E8D4]/20 bg-[#14110F] px-3.5 text-sm font-semibold text-[#F3E8D4]"
                  >
                    {bundle.content.items.map((item) => (
                      <option key={item.id} value={item.name}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span
                    className="mb-1.5 block text-[11px] uppercase tracking-[0.12em] text-[#BDAE97]"
                    style={{ fontFamily: 'var(--font-space-mono)' }}
                  >
                    Size
                  </span>
                  <select
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                    className="min-h-[48px] w-full rounded-[14px] border border-[#F3E8D4]/20 bg-[#14110F] px-3.5 text-sm font-semibold text-[#F3E8D4]"
                  >
                    {PIZZA_SIZES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span
                    className="mb-1.5 block text-[11px] uppercase tracking-[0.12em] text-[#BDAE97]"
                    style={{ fontFamily: 'var(--font-space-mono)' }}
                  >
                    Your name
                  </span>
                  <input
                    type="text"
                    placeholder="e.g. Ali Raza"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="min-h-[48px] w-full rounded-[14px] border border-[#F3E8D4]/20 bg-[#14110F] px-3.5 text-sm text-[#F3E8D4] placeholder:text-[#7E7062]"
                  />
                </label>

                <label className="block">
                  <span
                    className="mb-1.5 block text-[11px] uppercase tracking-[0.12em] text-[#BDAE97]"
                    style={{ fontFamily: 'var(--font-space-mono)' }}
                  >
                    Phone
                  </span>
                  <input
                    type="tel"
                    placeholder="03__ _______"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="min-h-[48px] w-full rounded-[14px] border border-[#F3E8D4]/20 bg-[#14110F] px-3.5 text-sm text-[#F3E8D4] placeholder:text-[#7E7062]"
                  />
                </label>
              </div>

              {orderMode === 'Delivery' ? (
                <label className="mt-4 block">
                  <span
                    className="mb-1.5 block text-[11px] uppercase tracking-[0.12em] text-[#BDAE97]"
                    style={{ fontFamily: 'var(--font-space-mono)' }}
                  >
                    Delivery address in Phalia
                  </span>
                  <input
                    type="text"
                    placeholder="House, street, mohalla / road"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="min-h-[48px] w-full rounded-[14px] border border-[#F3E8D4]/20 bg-[#14110F] px-3.5 text-sm text-[#F3E8D4] placeholder:text-[#7E7062]"
                  />
                </label>
              ) : null}

              <label className="mt-4 block">
                <span
                  className="mb-1.5 block text-[11px] uppercase tracking-[0.12em] text-[#BDAE97]"
                  style={{ fontFamily: 'var(--font-space-mono)' }}
                >
                  Extras &amp; spice notes
                </span>
                <textarea
                  rows={2}
                  placeholder="Extra cheese, stuffed crust, spice level, fries or drink..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-[14px] border border-[#F3E8D4]/20 bg-[#14110F] p-3.5 text-sm text-[#F3E8D4] placeholder:text-[#7E7062]"
                />
              </label>

              <button
                type="submit"
                className="mt-5 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#FF6A2B] px-6 text-base font-extrabold text-[#14110F] transition-all duration-150 hover:brightness-110"
              >
                <span>{primaryChannel?.label ?? 'Send order request'}</span>
                <span aria-hidden="true">→</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* DARK VOLCANIC FAQ ACCORDION */}
      {bundle.content.faqs.length > 0 ? (
        <section
          id="faqs"
          data-surface="dark"
          aria-labelledby="faqs-title"
          className="relative bg-[#14110F] py-20 text-[#F3E8D4]"
        >
          <div className="mx-auto w-full max-w-[820px] px-4 sm:px-6">
            <div className="mb-10 text-center">
              <span
                className="text-[12px] uppercase tracking-[0.14em] text-[#FFB347]"
                style={{ fontFamily: 'var(--font-space-mono)' }}
              >
                Quick Answers · Phalia
              </span>
              <h2
                id="faqs-title"
                className="mt-2 uppercase leading-[0.94]"
                style={{
                  fontFamily: 'var(--font-display-family)',
                  fontSize: 'clamp(2.6rem, 5.4vw, 4.4rem)',
                  color: '#F3E8D4',
                }}
              >
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {bundle.content.faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-2xl border border-[#F3E8D4]/15 bg-[#1D1815]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-4 text-left text-base font-bold text-[#F3E8D4]"
                    >
                      <span>{faq.question}</span>
                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xl font-bold text-[#FF6A2B] transition-transform duration-200"
                        style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                      >
                        +
                      </span>
                    </button>
                    {isOpen ? (
                      <div className="px-6 pb-5 text-sm leading-relaxed text-[#BDAE97]">
                        {faq.answer}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      <Dialog
        open={Boolean(dialogMessage)}
        title={`${bundle.brand.displayName} — Order Preview`}
        onClose={() => setDialogMessage(null)}
      >
        <p>{dialogMessage}</p>
      </Dialog>
    </>
  );
}
