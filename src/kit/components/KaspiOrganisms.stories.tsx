import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { KaspiSavingsHero } from './KaspiSavingsHero';
import { KaspiCartDock } from './KaspiCartDock';
import { KaspiProductCard } from './KaspiProductCard';
import { KaspiBottomSheet } from './KaspiBottomSheet';
import { KaspiTabBar } from './KaspiTabBar';

const meta: Meta<typeof KaspiSavingsHero> = {
  title: 'Организмы/Kaspi Club Organisms',
  component: KaspiSavingsHero,
  tags: ['autodocs'],
};

export default meta;

export const SavingsHeroPositive: StoryObj<typeof KaspiSavingsHero> = {
  args: {
    grossSavings: 18,
    subscriptionPrice: 10,
    deliveriesUsed: 4,
    maxDeliveries: 6,
    renewalDate: '1 января',
  },
};

export const SavingsHeroLowValue: StoryObj<typeof KaspiSavingsHero> = {
  args: {
    grossSavings: 4.5,
    subscriptionPrice: 10,
    deliveriesUsed: 1,
    maxDeliveries: 6,
    renewalDate: '1 января',
  },
};

export const CartDockWithSavings: StoryObj = {
  render: () => (
    <KaspiCartDock
      benefitText="С Kaspi Club доставка и сбор $0"
      benefitAmount="−$4.50"
      total={24}
      oldTotal={28.5}
      ctaLabel="Перейти к оплате"
    />
  ),
};

export const ProductCardInteractive: StoryObj = {
  render: () => {
    const [count, setCount] = React.useState(1);
    return (
      <div style={{ background: 'var(--surface-card)', padding: 16, borderRadius: 20 }}>
        <KaspiProductCard
          name="Молоко Parmalat 3,5%, 1 л"
          unit="$2.25 / шт"
          price={4.5}
          oldPrice={5.3}
          discount="-15%"
          rating="4.9 (840)"
          photo="/photos/milk.png"
          count={count}
          onIncrement={() => setCount((c) => c + 1)}
          onDecrement={() => setCount((c) => Math.max(0, c - 1))}
        />
      </div>
    );
  },
};

export const ConflictBottomSheet: StoryObj = {
  render: () => (
    <KaspiBottomSheet
      title="Время 19:00–21:00 только что заняли"
      description="Корзина и адрес сохранены. Выберите бесплатное окно завтра или срочную доставку сегодня."
      primaryLabel="Выбрать завтра 10:00–12:00 ($0)"
      secondaryLabel="Срочная к 18:00 (+$4.50)"
    />
  ),
};

export const HomeAndShopTabBars: StoryObj = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 375 }}>
      <KaspiTabBar mode="home" activeTab="home" unreadCount={1} />
      <KaspiTabBar mode="shop" activeTab="cart" cartCount={4} />
    </div>
  ),
};
