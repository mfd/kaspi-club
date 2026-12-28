import React from 'react';
import './kit-components.css';

export interface KaspiTabBarProps {
  mode?: 'home' | 'shop';
  activeTab?: string;
  cartCount?: number;
  unreadCount?: number;
  onSelect?: (tab: string) => void;
}

const HOME_TABS = [
  { id: 'home', label: 'Главная' },
  { id: 'qr', label: 'Kaspi QR' },
  { id: 'messages', label: 'Сообщения' },
  { id: 'services', label: 'Сервисы' },
];

const SHOP_TABS = [
  { id: 'shop', label: 'Магазин' },
  { id: 'fav', label: 'Избранное' },
  { id: 'cart', label: 'Корзина' },
  { id: 'orders', label: 'Заказы' },
  { id: 'kasper', label: 'Каспер' },
];

export const KaspiTabBar: React.FC<KaspiTabBarProps> = ({
  mode = 'home',
  activeTab = mode === 'home' ? 'home' : 'cart',
  cartCount = 4,
  unreadCount = 1,
  onSelect,
}) => {
  const tabs = mode === 'home' ? HOME_TABS : SHOP_TABS;
  return (
    <nav className="kui-tabbar" aria-label="Навигация приложения">
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        const badge =
          tab.id === 'cart' && cartCount > 0
            ? cartCount
            : tab.id === 'messages' && unreadCount > 0
              ? unreadCount
              : 0;
        return (
          <button
            key={tab.id}
            type="button"
            className={`kui-tabbar__item ${isActive ? 'is-active' : ''}`}
            onClick={() => onSelect?.(tab.id)}
          >
            <span className="kui-tabbar__dot" aria-hidden="true">
              {badge > 0 && <span className="kui-tabbar__badge">{badge}</span>}
            </span>
            <span className="kui-tabbar__label">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
