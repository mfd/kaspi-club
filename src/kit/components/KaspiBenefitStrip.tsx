import React from 'react';
import './kit-components.css';

export interface KaspiBenefitStripProps {
  text: string;
  amount?: string;
  tone?: 'bonus' | 'amber' | 'neutral';
}

export const KaspiBenefitStrip: React.FC<KaspiBenefitStripProps> = ({
  text,
  amount,
  tone = 'bonus',
}) => (
  <div className={`kui-benefit-strip kui-benefit-strip--${tone}`}>
    <span className="kui-benefit-strip__dot" aria-hidden="true" />
    <span className="kui-benefit-strip__text">{text}</span>
    {amount && <strong className="kui-benefit-strip__amount">{amount}</strong>}
  </div>
);
