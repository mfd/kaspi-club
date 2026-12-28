import React from 'react';
import { KaspiBenefitStrip } from './KaspiBenefitStrip';
import { KaspiButton } from './KaspiButton';
import './kit-components.css';

export interface KaspiCartDockProps {
  benefitText?: string;
  benefitAmount?: string;
  total: number;
  oldTotal?: number;
  ctaLabel: string;
  onCtaClick?: () => void;
}

export const KaspiCartDock: React.FC<KaspiCartDockProps> = ({
  benefitText,
  benefitAmount,
  total,
  oldTotal,
  ctaLabel,
  onCtaClick,
}) => (
  <div className="kui-cart-dock">
    {benefitText && <KaspiBenefitStrip text={benefitText} amount={benefitAmount} />}
    <div className="kui-cart-dock__row">
      <div>
        <div className="kui-cart-dock__label">К оплате</div>
        <div className="kui-cart-dock__prices">
          <strong>${total.toFixed(2)}</strong>
          {oldTotal && oldTotal > total && <span>${oldTotal.toFixed(2)}</span>}
        </div>
      </div>
      <KaspiButton variant="primary" size="md" fullWidth={false} onClick={onCtaClick}>
        {ctaLabel}
      </KaspiButton>
    </div>
  </div>
);
