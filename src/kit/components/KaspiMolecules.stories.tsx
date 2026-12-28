import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { KaspiBenefitStrip } from './KaspiBenefitStrip';
import { KaspiDeliverySlotTile } from './KaspiDeliverySlotTile';
import { KaspiListRow } from './KaspiListRow';
import { KaspiNavHeader } from './KaspiNavHeader';

const meta: Meta<typeof KaspiDeliverySlotTile> = {
  title: 'Молекулы/Delivery & Rows',
  component: KaspiDeliverySlotTile,
  tags: ['autodocs'],
};

export default meta;

export const DeliverySlots: StoryObj = {
  render: () => {
    const [selected, setSelected] = React.useState('sub_today');
    return (
      <div style={{ background: 'var(--surface-card)', padding: 16, borderRadius: 20, display: 'flex', gap: 10 }}>
        <KaspiDeliverySlotTile
          day="сегодня"
          time="⚡ к 18:00"
          tag="$3 + $1.50"
          selected={selected === 'express'}
          onClick={() => setSelected('express')}
        />
        <KaspiDeliverySlotTile
          day="сегодня"
          time="19:00 – 21:00"
          tag="$0 · подписка"
          isSubscription
          selected={selected === 'sub_today'}
          onClick={() => setSelected('sub_today')}
        />
        <KaspiDeliverySlotTile
          day="завтра"
          time="10:00 – 12:00"
          tag="$0 · подписка"
          isSubscription
          selected={selected === 'sub_tomorrow'}
          onClick={() => setSelected('sub_tomorrow')}
        />
      </div>
    );
  },
};

export const BenefitStrips: StoryObj = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: 340 }}>
      <KaspiBenefitStrip text="Бесплатная доставка и 0% сбора с Kaspi Club" amount="−$4.50" tone="bonus" />
      <KaspiBenefitStrip text="Все 6 доставок использованы · обновление 1 января" tone="amber" />
    </div>
  ),
};

export const NavigationAndListRows: StoryObj = {
  render: () => (
    <div style={{ width: 360, borderRadius: 20, overflow: 'hidden', background: 'var(--surface-card)' }}>
      <KaspiNavHeader title="Kaspi Club" subtitle="Активна до 1 января" />
      <KaspiListRow title="Магазин на Kaspi.kz" subtitle="2 доставки в декабре" value="−$9.00" valueTone="green" showChevron />
      <KaspiListRow title="Magnum Продукты" subtitle="2 доставки в декабре" value="−$9.00" valueTone="green" showChevron />
      <KaspiListRow title="Следующее списание" subtitle="Kaspi Gold · *4821" value="$10.00" divider={false} />
    </div>
  ),
};
