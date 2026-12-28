import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { KaspiCircumstances } from '../prototype/engine';
import { KaspiPhoneFrame } from '../prototype/KaspiPhoneFrame';

interface DevicePageProps {
  theme: 'light' | 'dark';
  onThemeChange: (theme: 'light' | 'dark') => void;
}

const CIRCUMSTANCE_ITEMS: { key: keyof KaspiCircumstances; label: string; hint: string }[] = [
  {
    key: 'expiredSub',
    label: 'Подписка истекла (Возврат)',
    hint: 'Открыть корзину бывшего подписчика ($28.50 vs $34)',
  },
  {
    key: 'slotConflict',
    label: 'Время 19:00–21:00 заняли',
    hint: 'Показать шторку перевыбора слота без скрытой доплаты',
  },
  {
    key: 'limitExhausted',
    label: 'Все 6 доставок потрачены',
    hint: 'Корзина с предупреждением о следующем цикле 1 января',
  },
  {
    key: 'lowValue',
    label: 'Выгода ниже $10 ($4.50)',
    hint: 'Честный итог месяца при 1 заказе и открытая отмена',
  },
  {
    key: 'repeatOrder',
    label: 'Повтор заказа (19 дек)',
    hint: '4-я доставка и выход в +$8 чистой выгоды',
  },
  {
    key: 'dec29Summary',
    label: '29 декабря (за 3 дня)',
    hint: 'Сообщение с итогами декабря перед продлением',
  },
];

export const DevicePage: React.FC<DevicePageProps> = ({ theme, onThemeChange }) => {
  const [circumstances, setCircumstances] = useState<KaspiCircumstances>({});
  const [resetKey, setResetKey] = useState(0);

  const toggleCircumstance = (key: keyof KaspiCircumstances) => {
    setCircumstances((prev) => {
      const nextVal = !prev[key];
      return nextVal ? { [key]: true } : {};
    });
  };

  const handleReset = () => {
    setCircumstances({});
    setResetKey((k) => k + 1);
  };

  return (
    <div className={`device-page ${theme === 'dark' ? 'page-dark' : ''}`}>
      <header className="device-header">
        <h1>Kaspi Club на устройстве</h1>
        <p>
          Интерактивный прототип: переходите по экранам, меняйте время доставки, добавляйте товары
          и проверяйте краевые состояния через панель «Обстоятельства».
        </p>
        <div className="device-header__bar">
          <Link to="/" className="device-back-link">
            ← К списку экранов
          </Link>
          <div className={`theme-pill ${theme === 'dark' ? 'is-dark-surface' : ''}`} role="tablist" aria-label="Тема">
            <button
              type="button"
              role="tab"
              aria-selected={theme === 'light'}
              className={`theme-pill__btn ${theme === 'light' ? 'is-active' : ''}`}
              onClick={() => onThemeChange('light')}
            >
              Светлая
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={theme === 'dark'}
              className={`theme-pill__btn ${theme === 'dark' ? 'is-active' : ''}`}
              onClick={() => onThemeChange('dark')}
            >
              Тёмная
            </button>
          </div>
        </div>
      </header>

      <div className="device-stage">
        <aside className="circumstances-card" aria-label="Обстоятельства">
          <div className="circumstances-head">
            <h2>Обстоятельства</h2>
            <button type="button" className="circumstances-reset" onClick={handleReset}>
              Начать сначала
            </button>
          </div>
          <div className="circumstances-list">
            {CIRCUMSTANCE_ITEMS.map((item) => (
              <label key={item.key} className="circ-item">
                <input
                  type="checkbox"
                  checked={Boolean(circumstances[item.key])}
                  onChange={() => toggleCircumstance(item.key)}
                />
                <span>
                  {item.label}
                  <small>{item.hint}</small>
                </span>
              </label>
            ))}
          </div>
        </aside>

        <KaspiPhoneFrame
          initialScreen="home"
          theme={theme}
          bezel={true}
          circumstances={circumstances}
          resetKey={resetKey}
        />

        <div aria-hidden="true" />
      </div>
    </div>
  );
};
