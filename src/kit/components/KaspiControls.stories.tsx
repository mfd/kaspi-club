import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { KaspiBadge } from './KaspiBadge';
import { KaspiChip } from './KaspiChip';
import { KaspiSwitch } from './KaspiSwitch';
import { KaspiCheckbox } from './KaspiCheckbox';

const meta: Meta<typeof KaspiBadge> = {
  title: 'Атомы/Controls & Badges',
  component: KaspiBadge,
  tags: ['autodocs'],
};

export default meta;

export const Badges: StoryObj<typeof KaspiBadge> = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <KaspiBadge tone="bonus">−$4.50 с Kaspi Club</KaspiBadge>
      <KaspiBadge tone="brand">Осталось 4 из 6</KaspiBadge>
      <KaspiBadge tone="blue">Продление 1 января</KaspiBadge>
      <KaspiBadge tone="amber">Все 6 доставок потрачены</KaspiBadge>
      <KaspiBadge tone="neutral">$10/мес</KaspiBadge>
    </div>
  ),
};

export const ChipsOnIsland: StoryObj = {
  render: () => (
    <div style={{ background: 'var(--surface-card)', padding: 14, borderRadius: 16, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <KaspiChip label="Все товары" active count={8} />
      <KaspiChip label="Молочное" count={2} />
      <KaspiChip label="Овощи и фрукты" count={3} />
      <KaspiChip label="Скидки" count={7} />
    </div>
  ),
};

export const SwitchAndConsent: StoryObj = {
  render: () => {
    const [autoRenew, setAutoRenew] = React.useState(true);
    const [consent, setConsent] = React.useState(false);
    return (
      <div style={{ background: 'var(--surface-card)', padding: 16, borderRadius: 16, display: 'flex', flexDirection: 'column', gap: 14, width: 320 }}>
        <KaspiSwitch checked={autoRenew} onChange={setAutoRenew} label="Автопродление 1 января ($10)" />
        <KaspiCheckbox
          checked={consent}
          onChange={setConsent}
          label="Согласен с оплатой $34.00 сегодня"
          sublabel="Далее $10/мес с 1 февраля, отмена в любой момент"
        />
      </div>
    );
  },
};
