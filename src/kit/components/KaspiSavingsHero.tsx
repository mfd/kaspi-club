import React from 'react';
import './kit-components.css';

export interface KaspiSavingsHeroProps {
  monthLabel?: string;
  grossSavings: number;
  subscriptionPrice?: number;
  deliveriesUsed: number;
  maxDeliveries?: number;
  renewalDate?: string;
}

export const KaspiSavingsHero: React.FC<KaspiSavingsHeroProps> = ({
  monthLabel = 'Декабрь · Kaspi Club',
  grossSavings,
  subscriptionPrice = 10,
  deliveriesUsed,
  maxDeliveries = 6,
  renewalDate = '1 января',
}) => {
  const net = +(grossSavings - subscriptionPrice).toFixed(2);
  const isPositive = net >= 0;
  const pct = Math.min(100, Math.round((deliveriesUsed / maxDeliveries) * 100));

  return (
    <section className={`kui-savings-hero ${isPositive ? 'is-positive' : 'is-low'}`}>
      <div className="kui-savings-hero__kicker">{monthLabel}</div>
      <div className="kui-savings-hero__main">
        <div className="kui-savings-hero__value">
          {isPositive ? `+$${net.toFixed(2)}` : `$${grossSavings.toFixed(2)}`}
        </div>
        <div className="kui-savings-hero__caption">
          {isPositive
            ? `Чистая выгода после платы $${subscriptionPrice}`
            : `Сэкономлено из $${subscriptionPrice} стоимости подписки`}
        </div>
      </div>
      <div className="kui-savings-hero__formula">
        Экономия ${grossSavings.toFixed(2)} − подписка ${subscriptionPrice.toFixed(2)}
      </div>
      <div className="kui-savings-hero__progress">
        <div className="kui-savings-hero__bar">
          <div className="kui-savings-hero__fill" style={{ width: `${pct}%` }} />
        </div>
        <div className="kui-savings-hero__stats">
          <span>Использовано {deliveriesUsed} из {maxDeliveries} доставок</span>
          <span>Продление {renewalDate}</span>
        </div>
      </div>
    </section>
  );
};
