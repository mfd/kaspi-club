import React from 'react';
import './kit-components.css';

export interface KaspiDeliverySlotTileProps {
  time: string;
  day: string;
  tag: string;
  isSubscription?: boolean;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export const KaspiDeliverySlotTile: React.FC<KaspiDeliverySlotTileProps> = ({
  time,
  day,
  tag,
  isSubscription = false,
  selected = false,
  disabled = false,
  onClick,
}) => (
  <button
    type="button"
    disabled={disabled}
    onClick={onClick}
    className={[
      'kui-slot-tile',
      selected ? 'is-selected' : '',
      isSubscription ? 'is-sub' : '',
      disabled ? 'is-disabled' : '',
    ]
      .filter(Boolean)
      .join(' ')}
    aria-pressed={selected}
  >
    <span className="kui-slot-tile__day">{day}</span>
    <strong className="kui-slot-tile__time">{time}</strong>
    <span className="kui-slot-tile__tag">{disabled ? 'Занято' : tag}</span>
  </button>
);
