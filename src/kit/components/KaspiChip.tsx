import React from 'react';
import './kit-components.css';

export interface KaspiChipProps {
  label: string;
  active?: boolean;
  count?: number;
  onClick?: () => void;
}

export const KaspiChip: React.FC<KaspiChipProps> = ({
  label,
  active = false,
  count,
  onClick,
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`kui-chip ${active ? 'kui-chip--active' : ''}`}
    aria-pressed={active}
  >
    <span>{label}</span>
    {typeof count === 'number' && <span className="kui-chip__count">{count}</span>}
  </button>
);
