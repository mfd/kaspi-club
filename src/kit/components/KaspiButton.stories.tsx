import type { Meta, StoryObj } from '@storybook/react';
import { KaspiButton } from './KaspiButton';

const meta: Meta<typeof KaspiButton> = {
  title: 'Атомы/Button',
  component: KaspiButton,
  tags: ['autodocs'],
  args: {
    children: 'Оформить заказ за $24.00',
    variant: 'primary',
    size: 'lg',
    fullWidth: true,
    disabled: false,
    loading: false,
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'brand', 'secondary', 'ghost', 'destructive'],
    },
    size: {
      control: 'select',
      options: ['lg', 'md', 'sm'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof KaspiButton>;

export const Primary: Story = {};

export const BrandKaspi: Story = {
  args: {
    variant: 'brand',
    children: 'Подключить Kaspi Club · $10/мес',
  },
};

export const WithSubtitle: Story = {
  args: {
    variant: 'primary',
    children: 'Оплатить $24.00',
    subtitle: 'Экономия $4.50 с Kaspi Club',
  },
};

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    children: 'Отключить автопродление',
  },
};
