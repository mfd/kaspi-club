import React from 'react';
import './kit-components.css';

export type BadgeTone = 'bonus' | 'brand' | 'blue' | 'amber' | 'neutral';

export interface KaspiBadgeProps {
  tone?: BadgeTone;
  size?: 'sm' | 'md';
  children: React.ReactNode;
}

export const KaspiBadge: React.FC<KaspiBadgeProps> = ({
  tone = 'bonus',
  size = 'md',
  children,
}) => (
  <span className={`kui-badge kui-badge--${tone} kui-badge--${size}`}>
    {children}
  </span>
);
